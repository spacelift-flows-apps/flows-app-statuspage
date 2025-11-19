import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfIncidents: AppBlock = {
  name: "Get a list of incidents",
  description: "Get a list of incidents",
  category: "Incidents",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        q: {
          name: "Q",
          description:
            "If this is specified, search for the text query string in the incidents' name, status, postmortem_body, and incident_updates fields.",
          type: "string",
          required: false,
        },
        limit: {
          name: "Limit",
          description:
            "The maximum number of rows to return per page. The default and maximum limit is 100.",
          type: "number",
          required: false,
        },
        page: {
          name: "Page",
          description: "Page offset to fetch.",
          type: "number",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.q !== undefined) queryParams.append("q", String(config.q));
        if (config.limit !== undefined)
          queryParams.append("limit", String(config.limit));
        if (config.page !== undefined)
          queryParams.append("page", String(config.page));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to get a list of incidents: ${errorMessage}`);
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
          description: "Get an incident",
          properties: {
            id: {
              type: "string",
              description: "Incident Identifier",
            },
            components: {
              type: "array",
              description: "Incident components",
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
            created_at: {
              type: "string",
              description: "The timestamp when the incident was created at.",
            },
            impact: {
              type: "string",
              description: "The impact of the incident.",
              enum: ["none", "maintenance", "minor", "major", "critical"],
            },
            impact_override: {
              type: "string",
              description: "value to override calculated impact value",
              enum: ["none", "maintenance", "minor", "major", "critical"],
            },
            incident_updates: {
              type: "array",
              description: "The incident updates for incident.",
              items: {
                type: "object",
                description: "Update a previous incident update",
                properties: {
                  id: {
                    type: "string",
                    description: "Incident Update Identifier.",
                  },
                  incident_id: {
                    type: "string",
                    description: "Incident Identifier.",
                  },
                  affected_components: {
                    type: "array",
                    description:
                      "Affected components associated with the incident update.",
                    items: {
                      type: "object",
                    },
                  },
                  body: {
                    type: "string",
                    description: "Incident update body.",
                  },
                  created_at: {
                    type: "string",
                    description:
                      "The timestamp when the incident update was created at.",
                  },
                  custom_tweet: {
                    type: "string",
                    description:
                      "An optional customized tweet message for incident postmortem.",
                  },
                  deliver_notifications: {
                    type: "boolean",
                    description: "Controls whether to delivery notifications.",
                  },
                  display_at: {
                    type: "string",
                    description: "Timestamp when incident update is happened.",
                  },
                  status: {
                    type: "string",
                    description:
                      "The incident status. For realtime incidents, valid values are investigating, identified, monitoring, and resolved. For scheduled incidents, valid values are scheduled, in_progress, verifying, and completed.",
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
                  tweet_id: {
                    type: "string",
                    description:
                      "Tweet identifier associated to this incident update.",
                  },
                  twitter_updated_at: {
                    type: "string",
                    description: "The timestamp when twitter updated at.",
                  },
                  updated_at: {
                    type: "string",
                    description:
                      "The timestamp when the incident update is updated.",
                  },
                  wants_twitter_update: {
                    type: "boolean",
                    description: "Controls whether to create twitter update.",
                  },
                },
              },
            },
            incident_impacts: {
              type: "array",
              description:
                "The incident impacts for the incident (limited to 500).",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                    description: "Incident Impact Identifier",
                  },
                  tenant_id: {
                    type: "string",
                    description: "The tenant ID associated with the impact.",
                  },
                  atlassian_organization_id: {
                    type: "string",
                    description:
                      "The Atlassian organization ID associated with the impact.",
                  },
                  product_name: {
                    type: "string",
                    description: "The product name associated with the impact.",
                  },
                  experiences: {
                    type: "array",
                    description: "The list of experiences impacted.",
                    items: {
                      type: "string",
                    },
                  },
                  created_at: {
                    type: "string",
                    description: "The timestamp when the impact was created.",
                  },
                },
              },
            },
            metadata: {
              type: "Object",
              description:
                "Metadata attached to the incident. Top level values must be objects.",
            },
            monitoring_at: {
              type: "string",
              description:
                "The timestamp when incident entered monitoring state.",
            },
            name: {
              type: "string",
              description:
                "Incident Name. There is a maximum limit of 255 characters.",
            },
            page_id: {
              type: "string",
              description: "Incident Page Identifier",
            },
            postmortem_body: {
              type: "string",
              description: "Body of the Postmortem.",
            },
            postmortem_body_last_updated_at: {
              type: "string",
              description:
                "The timestamp when the incident postmortem body was last updated at.",
            },
            postmortem_ignored: {
              type: "boolean",
              description:
                "Controls whether the incident will have postmortem.",
            },
            postmortem_notified_subscribers: {
              type: "boolean",
              description:
                "Indicates whether subscribers are already notificed about postmortem.",
            },
            postmortem_notified_twitter: {
              type: "boolean",
              description:
                "Controls whether to decide if notify postmortem on twitter.",
            },
            postmortem_published_at: {
              type: "boolean",
              description: "The timestamp when the postmortem was published.",
            },
            resolved_at: {
              type: "string",
              description: "The timestamp when incident was resolved.",
            },
            scheduled_auto_completed: {
              type: "boolean",
              description:
                "Controls whether the incident is scheduled to automatically change to complete.",
            },
            scheduled_auto_in_progress: {
              type: "boolean",
              description:
                "Controls whether the incident is scheduled to automatically change to in progress.",
            },
            scheduled_for: {
              type: "string",
              description: "The timestamp the incident is scheduled for.",
            },
            auto_transition_deliver_notifications_at_end: {
              type: "boolean",
              description:
                "Controls whether send notification when scheduled maintenances auto transition to completed.",
            },
            auto_transition_deliver_notifications_at_start: {
              type: "boolean",
              description:
                "Controls whether send notification when scheduled maintenances auto transition to started.",
            },
            auto_transition_to_maintenance_state: {
              type: "boolean",
              description:
                "Controls whether change components status to under_maintenance once scheduled maintenance is in progress.",
            },
            auto_transition_to_operational_state: {
              type: "boolean",
              description:
                "Controls whether change components status to operational once scheduled maintenance completes.",
            },
            scheduled_remind_prior: {
              type: "boolean",
              description:
                "Controls whether to remind subscribers prior to scheduled incidents.",
            },
            scheduled_reminded_at: {
              type: "string",
              description:
                "The timestamp when the scheduled incident reminder was sent at.",
            },
            scheduled_until: {
              type: "string",
              description: "The timestamp the incident is scheduled until.",
            },
            shortlink: {
              type: "string",
              description: "Incident Shortlink.",
            },
            status: {
              type: "string",
              description:
                "The incident status. For realtime incidents, valid values are investigating, identified, monitoring, and resolved. For scheduled incidents, valid values are scheduled, in_progress, verifying, and completed.",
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
            updated_at: {
              type: "string",
              description: "The timestamp when the incident was updated at.",
            },
            reminder_intervals: {
              type: "string",
              description:
                'Custom reminder intervals for unresolved/open incidents. Not applicable for <strong>Scheduled maintenance</strong><br>There are 4 possible states for reminder_intervals:<br><strong>DEFAULT:</strong> NULL, representing a default behavior with intervals [3, 6, 12, 24].<br><strong>AFTER:</strong> A serialized array of strictly increasing intervals, each integer ranges from [1-24] (inclusive). Ex "[1, 5, 7, 10]"<br><strong>EVERY:</strong> An integer in the range [1-24] as a string, representing equal intervals. Ex "4" for [4, 8, 12, 16, 20, 24]<br><strong>OFF:</strong> A serialized empty array, for example, "[]", meaning no reminder notifications will be sent.',
            },
          },
        },
      },
    },
  },
};
