import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfTemplates: AppBlock = {
  name: "Get a list of templates",
  description: "Get a list of templates",
  category: "Templates",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        page: {
          name: "Page",
          description: "Page offset to fetch.",
          type: "number",
          required: false,
        },
        per_page: {
          name: "Per Page",
          description: "Number of results to return per page.",
          type: "number",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incident_templates`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.page !== undefined)
          queryParams.append("page", String(config.page));
        if (config.per_page !== undefined)
          queryParams.append("per_page", String(config.per_page));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to get a list of templates: ${errorMessage}`);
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
        type: "array",
        items: {
          type: "object",
          description: "Get a list of templates",
          properties: {
            id: {
              type: "string",
              description: "Incident Template Identifier",
            },
            components: {
              type: "array",
              description: "Affected components",
              items: {
                type: "object",
                description: "Add page access groups to a component",
                properties: {
                  id: {
                    type: "string",
                    description: "Identifier for component",
                  },
                  page_id: {
                    type: "string",
                    description: "Page identifier",
                  },
                  group_id: {
                    type: "string",
                    description: "Component Group identifier",
                  },
                  created_at: {
                    type: "string",
                  },
                  updated_at: {
                    type: "string",
                  },
                  group: {
                    type: "boolean",
                    description: "Is this component a group",
                  },
                  name: {
                    type: "string",
                    description: "Display name for component",
                  },
                  description: {
                    type: "string",
                    description: "More detailed description for component",
                  },
                  position: {
                    type: "integer",
                    description: "Order the component will appear on the page",
                  },
                  status: {
                    type: "string",
                    description: "Status of component",
                    enum: [
                      "operational",
                      "under_maintenance",
                      "degraded_performance",
                      "partial_outage",
                      "major_outage",
                      "",
                    ],
                  },
                  showcase: {
                    type: "boolean",
                    description: "Should this component be showcased",
                  },
                  only_show_if_degraded: {
                    type: "boolean",
                    description:
                      "Requires a special feature flag to be enabled",
                  },
                  automation_email: {
                    type: "string",
                    description:
                      "Requires a special feature flag to be enabled",
                  },
                  start_date: {
                    type: "string",
                    description: "The date this component started being used",
                  },
                },
              },
            },
            name: {
              type: "string",
              description:
                'Name of the template, as shown in the list on the "Templates" tab of the "Incidents" page',
            },
            title: {
              type: "string",
              description:
                "Title to be applied to the incident or maintenance when selecting this template",
            },
            body: {
              type: "string",
              description:
                "Body of the incident or maintenance update to be applied when selecting this template",
            },
            group_id: {
              type: "string",
              description:
                "Identifier of Template Group this template belongs to",
            },
            update_status: {
              type: "string",
              description:
                "The status the incident or maintenance should transition to when selecting this template",
              enum: [
                "investigating",
                "identified",
                "monitoring",
                "resolved",
                "scheduled",
                "in_progress",
                "verifying",
                "completed",
              ],
            },
            should_tweet: {
              type: "boolean",
              description:
                'Whether the "tweet update" checkbox should be selected when selecting this template',
            },
            should_send_notifications: {
              type: "boolean",
              description:
                'Whether the "deliver notifications" checkbox should be selected when selecting this template',
            },
          },
        },
      },
    },
  },
};
