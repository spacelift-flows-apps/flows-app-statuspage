import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAHistogramOfSubscribersByTypeAndThenState: AppBlock = {
  name: "Get a histogram of subscribers by type and then state",
  description: "Get a histogram of subscribers by type and then state",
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
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers/histogram_by_state`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a histogram of subscribers by type and then state: ${errorMessage}`,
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
        description: "Get a histogram of subscribers by type and then state",
        properties: {
          email: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
          sms: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
          webhook: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
          integration_partner: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
          slack: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
          teams: {
            type: "object",
            properties: {
              active: {
                type: "integer",
                description:
                  "The number of active subscribers found by the query.",
              },
              unconfirmed: {
                type: "integer",
                description:
                  "The number of unconfirmed subscribers found by the query.",
              },
              quarantined: {
                type: "integer",
                description:
                  "The number of quarantined subscribers found by the query.",
              },
              total: {
                type: "integer",
                description:
                  "The total number of subscribers found by the query.",
              },
            },
          },
        },
      },
    },
  },
};
