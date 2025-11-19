import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createAComponentGroup: AppBlock = {
  name: "Create a component group",
  description: "Create a component group",
  category: "Component Groups",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        description: {
          name: "Description",
          description: "Description of the component group.",
          type: "string",
          required: false,
        },
        component_group: {
          name: "Component Group",
          description: "The component_group",
          type: {
            type: "object",
            properties: {
              components: {
                type: "array",
                items: {
                  type: "string",
                },
              },
              name: {
                type: "string",
              },
            },
            required: ["components", "name"],
          },
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/component-groups`;

        // Build request body
        const body: any = {};
        if (config.description !== undefined)
          body.description = config.description;
        if (config.component_group !== undefined)
          body.component_group = config.component_group;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to create a component group: ${errorMessage}`,
          );
        }
      },
    },
  },

  outputs: {
    default: {
      name: "Result",
      description: "The response from the Statuspage API",
      default: true,
      possiblePrimaryParents: ["default"],
      type: {
        type: "object",
        description: "Get a component group",
        properties: {
          id: {
            type: "string",
            description: "Component Group Identifier",
          },
          page_id: {
            type: "string",
          },
          name: {
            type: "string",
          },
          description: {
            type: "string",
          },
          components: {
            type: "string",
          },
          position: {
            type: "string",
          },
          created_at: {
            type: "string",
          },
          updated_at: {
            type: "string",
          },
        },
      },
    },
  },
};
