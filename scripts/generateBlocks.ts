#!/usr/bin/env node

/**
 * Statuspage Blocks Generator
 *
 * Generates Flows blocks from Statuspage OpenAPI specification
 * Following the Jira app pattern for Atlassian service consistency
 */

import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Types for OpenAPI 3.0 structure
interface OpenAPISpec {
  openapi: string;
  info: {
    title: string;
    description: string;
    version: string;
  };
  tags?: Tag[];
  paths: Record<string, PathItem>;
  components?: {
    schemas?: Record<string, SchemaObject>;
    securitySchemes?: Record<string, any>;
  };
}

interface Tag {
  name: string;
  "x-displayName"?: string;
  description?: string;
}

interface PathItem {
  [method: string]: Operation;
}

interface Operation {
  tags?: string[];
  summary?: string;
  description?: string;
  operationId: string;
  parameters?: Parameter[];
  requestBody?: RequestBody;
  responses: Record<string, Response>;
}

interface Parameter {
  name: string;
  in: "path" | "query" | "header" | "cookie";
  description?: string;
  required?: boolean;
  schema?: SchemaObject;
}

interface RequestBody {
  description?: string;
  required?: boolean;
  content?: Record<string, { schema?: SchemaObject }>;
}

interface Response {
  description: string;
  content?: Record<string, { schema?: SchemaObject }>;
}

interface SchemaObject {
  type?: string;
  format?: string;
  description?: string;
  properties?: Record<string, SchemaObject>;
  items?: SchemaObject;
  required?: string[];
  $ref?: string;
  enum?: any[];
  additionalProperties?: boolean | SchemaObject;
  allOf?: SchemaObject[];
  oneOf?: SchemaObject[];
  anyOf?: SchemaObject[];
  example?: any;
}

interface BlockDefinition {
  name: string;
  description: string;
  category: string;
  method: string;
  path: string;
  operationId: string;
  varName: string; // Camel case variable name for the block
  pathParams: Parameter[];
  queryParams: Parameter[];
  requestBodySchema?: SchemaObject;
  responseSchema?: SchemaObject;
}

class StatuspageBlockGenerator {
  private schemaPath: string;
  private spec!: OpenAPISpec;
  private blocksDir: string;

  constructor(schemaPath: string) {
    this.schemaPath = schemaPath;
    this.blocksDir = path.join(__dirname, "..", "blocks");
  }

  async generate(): Promise<void> {
    console.log("Loading Statuspage OpenAPI schema...");
    this.spec = JSON.parse(fs.readFileSync(this.schemaPath, "utf-8"));

    console.log("Parsing operations...");
    const blocks = this.parseOperations();

    console.log(`Found ${blocks.length} operations`);

    // Group blocks by category
    const blocksByCategory = this.groupBlocksByCategory(blocks);

    console.log("Generating block files...");
    await this.generateBlockFiles(blocksByCategory);

    console.log("Generating blocks index...");
    await this.generateBlocksIndex(blocksByCategory);

    console.log("✓ Block generation complete!");
  }

  private parseOperations(): BlockDefinition[] {
    const blocks: BlockDefinition[] = [];
    const varNameCounts = new Map<string, number>();

    for (const [path, pathItem] of Object.entries(this.spec.paths)) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (
          method === "parameters" ||
          !["get", "post", "put", "patch", "delete"].includes(method)
        ) {
          continue;
        }

        const op = operation as Operation;
        if (!op.operationId) {
          console.warn(
            `Skipping operation without operationId: ${method} ${path}`,
          );
          continue;
        }

        const category = this.getCategoryForOperation(op);
        const pathParams: Parameter[] = [];
        const queryParams: Parameter[] = [];

        if (op.parameters) {
          for (const param of op.parameters) {
            if (param.in === "path") {
              pathParams.push(param);
            } else if (param.in === "query") {
              queryParams.push(param);
            }
          }
        }

        let requestBodySchema: SchemaObject | undefined;
        if (op.requestBody?.content?.["application/json"]?.schema) {
          requestBodySchema = op.requestBody.content["application/json"].schema;
        }

        let responseSchema: SchemaObject | undefined;
        const successResponse = op.responses["200"] || op.responses["201"];
        if (successResponse?.content?.["application/json"]?.schema) {
          responseSchema = successResponse.content["application/json"].schema;
        }

        const blockName = this.getBlockName(op);
        let varName = this.nameToVarName(blockName);

        // Handle duplicate variable names by appending method
        const count = varNameCounts.get(varName) || 0;
        if (count > 0) {
          varName = `${varName}${method.charAt(0).toUpperCase() + method.slice(1)}`;
        }
        varNameCounts.set(varName, count + 1);

        blocks.push({
          name: blockName,
          description:
            op.summary || op.description || `${method.toUpperCase()} ${path}`,
          category,
          method: method.toUpperCase(),
          path,
          operationId: op.operationId,
          varName,
          pathParams,
          queryParams,
          requestBodySchema,
          responseSchema,
        });
      }
    }

    return blocks;
  }

  private getCategoryForOperation(op: Operation): string {
    if (op.tags && op.tags.length > 0) {
      const tag = this.spec.tags?.find((t) => t.name === op.tags![0]);
      return tag?.["x-displayName"] || tag?.name || op.tags[0];
    }
    return "General";
  }

  private getBlockName(op: Operation): string {
    // Use summary if available
    if (op.summary) {
      return op.summary;
    }

    // Generate name from operationId
    const opId = op.operationId;
    // Convert camelCase/PascalCase to Title Case
    return opId
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  }

  private groupBlocksByCategory(
    blocks: BlockDefinition[],
  ): Map<string, BlockDefinition[]> {
    const grouped = new Map<string, BlockDefinition[]>();

    for (const block of blocks) {
      const category = this.sanitizeCategoryName(block.category);
      if (!grouped.has(category)) {
        grouped.set(category, []);
      }
      grouped.get(category)!.push(block);
    }

    return grouped;
  }

  private sanitizeCategoryName(category: string): string {
    return category
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  private async generateBlockFiles(
    blocksByCategory: Map<string, BlockDefinition[]>,
  ): Promise<void> {
    // Clean up existing blocks directory
    if (fs.existsSync(this.blocksDir)) {
      fs.rmSync(this.blocksDir, { recursive: true });
    }
    fs.mkdirSync(this.blocksDir, { recursive: true });

    for (const [category, blocks] of blocksByCategory) {
      const categoryDir = path.join(this.blocksDir, category);
      fs.mkdirSync(categoryDir, { recursive: true });

      for (const block of blocks) {
        const fileName = this.getBlockFileName(block);
        const filePath = path.join(categoryDir, `${fileName}.ts`);
        const content = this.generateBlockCode(block);
        fs.writeFileSync(filePath, content);
      }
    }
  }

  private getBlockFileName(block: BlockDefinition): string {
    return block.varName
      .replace(/([A-Z])/g, (match, _p1, offset) =>
        offset > 0 ? `-${match.toLowerCase()}` : match.toLowerCase(),
      )
      .replace(/^-/, "");
  }

  private nameToVarName(name: string): string {
    // Convert "Create an incident" to "createAnIncident"
    return name
      .split(" ")
      .map((word, index) => {
        const cleaned = word.replace(/[^a-zA-Z0-9]/g, "");
        if (index === 0) {
          return cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
        }
        return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
      })
      .join("");
  }

  private generateBlockCode(block: BlockDefinition): string {
    const configProperties = this.generateConfigProperties(block);
    const eventHandlerBody = this.generateEventHandler(block);
    const outputType = this.generateOutputType(block);

    return `import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const ${block.varName}: AppBlock = {
  name: "${block.name}",
  description: "${this.escapeString(block.description)}",
  category: "${block.category}",

  inputs: {
    default: {
      config: ${configProperties},
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

${eventHandlerBody}
      },
    },
  },

  outputs: {
    default: {
      name: "Result",
      description: "The response from the Statuspage API",
      default: true,
      possiblePrimaryParents: ["default"],
      type: ${outputType},
    },
  },
};
`;
  }

  private generateConfigProperties(block: BlockDefinition): string {
    const properties: Record<string, any> = {};

    // Add path parameters
    for (const param of block.pathParams) {
      properties[param.name] = {
        name: this.toTitleCase(param.name),
        description: param.description || `The ${param.name}`,
        type: this.mapSchemaTypeToFlows(param.schema),
        required: param.required ?? true,
      };
    }

    // Add query parameters
    for (const param of block.queryParams) {
      properties[param.name] = {
        name: this.toTitleCase(param.name),
        description: param.description || `The ${param.name}`,
        type: this.mapSchemaTypeToFlows(param.schema),
        required: param.required ?? false,
      };
    }

    // Inline request body properties as individual config fields
    if (block.requestBodySchema) {
      const bodyProps = this.extractSchemaProperties(block.requestBodySchema);
      const propNames = Object.keys(bodyProps);

      // Check if this is a wrapped body with a single object property
      if (propNames.length === 1 && bodyProps[propNames[0]].properties) {
        // Extract the inner properties (e.g., from { "incident": { "name": ... } })
        const wrapperName = propNames[0];
        const innerProps = this.extractSchemaProperties(bodyProps[wrapperName]);
        const wrapperRequired = bodyProps[wrapperName].required || [];

        for (const [propName, propSchema] of Object.entries(innerProps)) {
          properties[propName] = {
            name: this.toTitleCase(propName),
            description: propSchema.description || `The ${propName}`,
            type: this.buildConfigType(propSchema),
            required: wrapperRequired.includes(propName),
          };
        }
      } else {
        // Direct properties (no wrapper)
        for (const [propName, propSchema] of Object.entries(bodyProps)) {
          properties[propName] = {
            name: this.toTitleCase(propName),
            description: propSchema.description || `The ${propName}`,
            type: this.buildConfigType(propSchema),
            required:
              block.requestBodySchema.required?.includes(propName) ?? false,
          };
        }
      }
    }

    return JSON.stringify(properties, null, 8).replace(/"([^"]+)":/g, "$1:");
  }

  private buildConfigType(schema: SchemaObject): any {
    // Resolve references first
    if (schema.$ref) {
      const resolved = this.resolveRef(schema.$ref);
      if (resolved) {
        return this.buildConfigType(resolved);
      }
    }

    // For primitives, return simple type
    if (schema.type === "string") return "string";
    if (schema.type === "number" || schema.type === "integer") return "number";
    if (schema.type === "boolean") return "boolean";

    // For arrays of primitives
    if (schema.type === "array" && schema.items) {
      if (schema.items.type === "string") return ["string"];
      if (schema.items.type === "number" || schema.items.type === "integer")
        return ["number"];
      if (schema.items.type === "boolean") return ["boolean"];

      // For arrays of objects, provide full schema
      return {
        type: "array",
        items: this.buildFlowsTypeObject(schema.items),
      };
    }

    // For objects, provide full schema with properties
    if (schema.type === "object" || schema.properties) {
      return this.buildFlowsTypeObject(schema);
    }

    // Default to string
    return "string";
  }

  private generateEventHandler(block: BlockDefinition): string {
    const lines: string[] = [];
    const hasParams =
      block.pathParams.length > 0 ||
      block.queryParams.length > 0 ||
      !!block.requestBodySchema;

    // Only declare config if we have parameters
    if (hasParams) {
      lines.push("        const config = input.event.inputConfig;");
    }

    // Build path with parameters
    lines.push("        // Build the API path");
    let pathTemplate = block.path;
    for (const param of block.pathParams) {
      pathTemplate = pathTemplate.replace(
        `{${param.name}}`,
        `\${config.${param.name}}`,
      );
    }
    lines.push(`        let path = \`${pathTemplate}\`;`);

    // Add query parameters
    if (block.queryParams.length > 0) {
      lines.push("");
      lines.push("        // Add query parameters");
      lines.push("        const queryParams = new URLSearchParams();");
      for (const param of block.queryParams) {
        lines.push(
          `        if (config.${param.name} !== undefined) queryParams.append("${param.name}", String(config.${param.name}));`,
        );
      }
      lines.push(
        "        if (queryParams.toString()) path += `?${queryParams}`;",
      );
    }

    // Build request body
    if (block.requestBodySchema) {
      const bodyProps = this.extractSchemaProperties(block.requestBodySchema);
      lines.push("");
      lines.push("        // Build request body");

      // Check if the body has a single wrapper property (common pattern in APIs)
      const propNames = Object.keys(bodyProps);
      if (propNames.length === 1 && bodyProps[propNames[0]].properties) {
        // This is a wrapped body like { "incident": { ... } }
        const wrapperName = propNames[0];
        const innerProps = this.extractSchemaProperties(bodyProps[wrapperName]);

        lines.push(`        const ${wrapperName}: any = {};`);
        for (const propName of Object.keys(innerProps)) {
          lines.push(
            `        if (config.${propName} !== undefined) ${wrapperName}.${propName} = config.${propName};`,
          );
        }
        lines.push(`        const body = { ${wrapperName} };`);
      } else {
        // Direct body properties
        lines.push("        const body: any = {};");
        for (const propName of Object.keys(bodyProps)) {
          lines.push(
            `        if (config.${propName} !== undefined) body.${propName} = config.${propName};`,
          );
        }
      }
    }

    // Make the API call
    lines.push("");
    lines.push("        try {");
    const hasBody = !!block.requestBodySchema;
    // DELETE methods should not send a body parameter even if schema exists
    const methodCall =
      hasBody && block.method !== "DELETE"
        ? `client.${block.method.toLowerCase()}(path, body)`
        : `client.${block.method.toLowerCase()}(path)`;

    lines.push(`          const result = await ${methodCall};`);
    lines.push("          await events.emit(result || {});");
    lines.push("        } catch (error) {");
    lines.push(
      '          const errorMessage = error instanceof Error ? error.message : "Unknown error";',
    );
    lines.push(
      `          throw new Error(\`Failed to ${block.name.toLowerCase()}: \${errorMessage}\`);`,
    );
    lines.push("        }");

    return lines.join("\n");
  }

  private generateOutputType(block: BlockDefinition): string {
    if (block.responseSchema) {
      const resolved = this.resolveSchemaFully(block.responseSchema);
      return this.schemaToFlowsTypeString(resolved);
    }

    return JSON.stringify(
      {
        type: "object",
        properties: {
          success: {
            type: "boolean",
            description: "Whether the operation was successful",
          },
        },
      },
      null,
      6,
    );
  }

  private resolveSchemaFully(schema: SchemaObject): SchemaObject {
    // Resolve $ref if present
    if (schema.$ref) {
      const resolved = this.resolveRef(schema.$ref);
      if (resolved) {
        return this.resolveSchemaFully(resolved);
      }
    }

    // Handle allOf by merging schemas
    if (schema.allOf) {
      const merged: SchemaObject = { type: "object", properties: {} };
      for (const subSchema of schema.allOf) {
        const resolved = this.resolveSchemaFully(subSchema);
        if (resolved.properties) {
          merged.properties = { ...merged.properties, ...resolved.properties };
        }
        if (resolved.required) {
          merged.required = [...(merged.required || []), ...resolved.required];
        }
      }
      return merged;
    }

    // Handle oneOf - take the first option for now
    if (schema.oneOf && schema.oneOf.length > 0) {
      return this.resolveSchemaFully(schema.oneOf[0]);
    }

    // Handle anyOf - take the first option for now
    if (schema.anyOf && schema.anyOf.length > 0) {
      return this.resolveSchemaFully(schema.anyOf[0]);
    }

    // Recursively resolve nested properties
    if (schema.properties) {
      const resolvedProps: Record<string, SchemaObject> = {};
      for (const [key, prop] of Object.entries(schema.properties)) {
        resolvedProps[key] = this.resolveSchemaFully(prop);
      }
      return { ...schema, properties: resolvedProps };
    }

    // Recursively resolve array items
    if (schema.items) {
      return { ...schema, items: this.resolveSchemaFully(schema.items) };
    }

    return schema;
  }

  private extractSchemaProperties(
    schema: SchemaObject,
  ): Record<string, SchemaObject> {
    // Resolve $ref if present
    if (schema.$ref) {
      const resolved = this.resolveRef(schema.$ref);
      if (resolved) {
        return this.extractSchemaProperties(resolved);
      }
    }

    if (schema.properties) {
      return schema.properties;
    }

    // Handle allOf
    if (schema.allOf) {
      const combined: Record<string, SchemaObject> = {};
      for (const subSchema of schema.allOf) {
        Object.assign(combined, this.extractSchemaProperties(subSchema));
      }
      return combined;
    }

    return {};
  }

  private resolveRef(ref: string): SchemaObject | null {
    // Handle #/components/schemas/SchemaName format
    const match = ref.match(/^#\/components\/schemas\/(.+)$/);
    if (match && this.spec.components?.schemas) {
      return this.spec.components.schemas[match[1]] || null;
    }
    return null;
  }

  private mapSchemaTypeToFlows(schema?: SchemaObject): string {
    if (!schema) return "string";

    switch (schema.type) {
      case "string":
        return "string";
      case "number":
      case "integer":
        return "number";
      case "boolean":
        return "boolean";
      case "array":
        return `["${this.mapSchemaTypeToFlows(schema.items)}"]`;
      case "object":
        return '{ type: "object" }';
      default:
        return "string";
    }
  }

  private schemaToFlowsTypeString(schema: SchemaObject): string {
    return JSON.stringify(this.buildFlowsTypeObject(schema), null, 6);
  }

  private buildFlowsTypeObject(schema: SchemaObject): Record<string, any> {
    const flowsType: Record<string, any> = {
      type: schema.type || "object",
    };

    // Add description if present
    if (schema.description) {
      flowsType.description = schema.description;
    }

    // Handle object properties recursively
    if (schema.properties) {
      flowsType.properties = {};
      for (const [propName, propSchema] of Object.entries(schema.properties)) {
        flowsType.properties[propName] = this.buildFlowsTypeObject(propSchema);
      }

      // Add required fields
      if (schema.required && schema.required.length > 0) {
        flowsType.required = schema.required;
      }
    }

    // Handle array items recursively
    if (schema.items) {
      if (schema.items.type === "object" && schema.items.properties) {
        // For arrays of objects, provide full schema
        flowsType.items = this.buildFlowsTypeObject(schema.items);
      } else {
        // For arrays of primitives
        flowsType.items = {
          type: schema.items.type || "string",
        };
        if (schema.items.description) {
          flowsType.items.description = schema.items.description;
        }
      }
    }

    // Handle enums
    if (schema.enum && schema.enum.length > 0) {
      flowsType.enum = schema.enum;
    }

    // Note: format field is not part of SDK's JsonSchema type, so we omit it

    return flowsType;
  }

  private toTitleCase(str: string): string {
    // Map of special cases for proper capitalization
    const specialCases: Record<string, string> = {
      id: "ID",
      ids: "IDs",
      api: "API",
      url: "URL",
      css: "CSS",
      html: "HTML",
      http: "HTTP",
      https: "HTTPS",
      rss: "RSS",
      sms: "SMS",
      json: "JSON",
      xml: "XML",
      ip: "IP",
      uri: "URI",
      svg: "SVG",
      png: "PNG",
    };

    return str
      .replace(/_/g, " ")
      .replace(/([A-Z])/g, " $1")
      .trim()
      .split(" ")
      .map((word) => {
        const lower = word.toLowerCase();
        // Check if this has a special capitalization
        if (specialCases[lower]) {
          return specialCases[lower];
        }
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ");
  }

  private escapeString(str: string): string {
    return str.replace(/"/g, '\\"').replace(/\n/g, " ");
  }

  private async generateBlocksIndex(
    blocksByCategory: Map<string, BlockDefinition[]>,
  ): Promise<void> {
    const imports: string[] = [];
    const exports: string[] = [];
    const blockEntries: string[] = [];

    for (const [category, blocks] of blocksByCategory) {
      imports.push(`// ${blocks[0].category} blocks`);
      for (const block of blocks) {
        const fileName = this.getBlockFileName(block);
        const varName = block.varName;
        imports.push(`import { ${varName} } from "./${category}/${fileName}";`);
        blockEntries.push(`  ${varName},`);
        exports.push(varName);
      }
      imports.push("");
    }

    const content = `${imports.join("\n")}
/**
 * Dictionary of all available blocks organized by category
 */
export const blocks = {
${blockEntries.join("\n")}
} as const;

// Named exports for individual blocks
export {
  ${exports.join(",\n  ")},
};
`;

    fs.writeFileSync(path.join(this.blocksDir, "index.ts"), content);
  }
}

// Run the generator
const schemaPath = path.join(__dirname, "schema.json");
const generator = new StatuspageBlockGenerator(schemaPath);

generator.generate().catch((error) => {
  console.error("Error generating blocks:", error);
  process.exit(1);
});
