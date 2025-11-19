import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getACountOfSubscribersByType: AppBlock = {
  name: "Get a count of subscribers by type",
  description: "Get a count of subscribers by type",
  category: "Subscribers",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        type: {
          name: "Type",
          description:
            "If this is present, only count subscribers of this type.",
          type: "string",
          required: false,
        },
        state: {
          name: "State",
          description:
            'If this is present, only count subscribers in this state. Specify state "all" to count subscribers in any states.',
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers/count`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.type !== undefined)
          queryParams.append("type", String(config.type));
        if (config.state !== undefined)
          queryParams.append("state", String(config.state));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a count of subscribers by type: ${errorMessage}`,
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
        description: "Get a count of subscribers by type",
        properties: {
          email: {
            type: "integer",
            description: "The number of Email subscribers found by the query.",
          },
          sms: {
            type: "integer",
            description:
              "The number of Webhook subscribers found by the query.",
          },
          webhook: {
            type: "integer",
            description: "The number of SMS subscribers found by the query.",
          },
          integration_partner: {
            type: "integer",
            description:
              "The number of integration partners found by the query.",
          },
          slack: {
            type: "integer",
            description: "The number of Slack subscribers found by the query.",
          },
          teams: {
            type: "integer",
            description:
              "The number of MS teams subscribers found by the query.",
          },
        },
      },
    },
  },
};
