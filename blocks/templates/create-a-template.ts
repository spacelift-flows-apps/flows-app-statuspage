import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createATemplate: AppBlock = {
  name: "Create a template",
  description: "Create a template",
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
        name: {
          name: "Name",
          description:
            'Name of the template, as shown in the list on the "Templates" tab of the "Incidents" page',
          type: "string",
          required: true,
        },
        title: {
          name: "Title",
          description:
            "Title to be applied to the incident or maintenance when selecting this template",
          type: "string",
          required: true,
        },
        body: {
          name: "Body",
          description:
            "The initial message, created as the first incident or maintenance update.",
          type: "string",
          required: true,
        },
        group_id: {
          name: "Group ID",
          description: "Identifier of Template Group this template belongs to",
          type: "string",
          required: false,
        },
        update_status: {
          name: "Update Status",
          description:
            "The status the incident or maintenance should transition to when selecting this template",
          type: "string",
          required: false,
        },
        should_tweet: {
          name: "Should Tweet",
          description:
            'Whether the "tweet update" checkbox should be selected when selecting this template',
          type: "boolean",
          required: false,
        },
        should_send_notifications: {
          name: "Should Send Notifications",
          description:
            'Whether the "deliver notifications" checkbox should be selected when selecting this template',
          type: "boolean",
          required: false,
        },
        component_ids: {
          name: "Component IDs",
          description: "List of component_ids affected by this incident",
          type: ["string"],
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incident_templates`;

        // Build request body
        const template: any = {};
        if (config.name !== undefined) template.name = config.name;
        if (config.title !== undefined) template.title = config.title;
        if (config.body !== undefined) template.body = config.body;
        if (config.group_id !== undefined) template.group_id = config.group_id;
        if (config.update_status !== undefined)
          template.update_status = config.update_status;
        if (config.should_tweet !== undefined)
          template.should_tweet = config.should_tweet;
        if (config.should_send_notifications !== undefined)
          template.should_send_notifications = config.should_send_notifications;
        if (config.component_ids !== undefined)
          template.component_ids = config.component_ids;
        const body = { template };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to create a template: ${errorMessage}`);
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
                  description: "Requires a special feature flag to be enabled",
                },
                automation_email: {
                  type: "string",
                  description: "Requires a special feature flag to be enabled",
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
};
