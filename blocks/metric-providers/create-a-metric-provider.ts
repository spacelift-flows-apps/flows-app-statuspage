import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createAMetricProvider: AppBlock = {
  name: "Create a metric provider",
  description: "Create a metric provider",
  category: "Metric Providers",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        email: {
          name: "Email",
          description: "Required by the Librato metrics provider.",
          type: "string",
          required: false,
        },
        password: {
          name: "Password",
          description: "The password",
          type: "string",
          required: false,
        },
        api_key: {
          name: "API Key",
          description:
            "Required by the Datadog and NewRelic type metrics providers.",
          type: "string",
          required: false,
        },
        api_token: {
          name: "API Token",
          description:
            "Required by the Librato, Datadog and Pingdom type metrics providers.",
          type: "string",
          required: false,
        },
        application_key: {
          name: "Application Key",
          description: "Required by the Pingdom-type metrics provider.",
          type: "string",
          required: false,
        },
        type: {
          name: "Type",
          description:
            'One of "Pingdom", "NewRelic", "Librato", "Datadog", or "Self"',
          type: "string",
          required: false,
        },
        metric_base_uri: {
          name: "Metric Base URI",
          description:
            "Required by the Datadog and NewRelic type metrics providers.",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics_providers`;

        // Build request body
        const metrics_provider: any = {};
        if (config.email !== undefined) metrics_provider.email = config.email;
        if (config.password !== undefined)
          metrics_provider.password = config.password;
        if (config.api_key !== undefined)
          metrics_provider.api_key = config.api_key;
        if (config.api_token !== undefined)
          metrics_provider.api_token = config.api_token;
        if (config.application_key !== undefined)
          metrics_provider.application_key = config.application_key;
        if (config.type !== undefined) metrics_provider.type = config.type;
        if (config.metric_base_uri !== undefined)
          metrics_provider.metric_base_uri = config.metric_base_uri;
        const body = { metrics_provider };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to create a metric provider: ${errorMessage}`,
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
        description: "Delete a metric provider",
        properties: {
          id: {
            type: "string",
            description: "Identifier for Metrics Provider",
          },
          type: {
            type: "string",
          },
          disabled: {
            type: "boolean",
          },
          metric_base_uri: {
            type: "string",
          },
          last_revalidated_at: {
            type: "string",
          },
          created_at: {
            type: "string",
          },
          updated_at: {
            type: "string",
          },
          page_id: {
            type: "integer",
          },
        },
      },
    },
  },
};
