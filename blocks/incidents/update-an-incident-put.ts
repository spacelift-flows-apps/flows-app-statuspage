import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAnIncidentPut: AppBlock = {
  name: "Update an incident",
  description: "Update an incident",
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
        incident_id: {
          name: "Incident ID",
          description: "Incident Identifier",
          type: "string",
          required: true,
        },
        name: {
          name: "Name",
          description:
            "Incident Name. There is a maximum limit of 255 characters.",
          type: "string",
          required: false,
        },
        status: {
          name: "Status",
          description:
            "The incident status. For realtime incidents, valid values are investigating, identified, monitoring, and resolved. For scheduled incidents, valid values are scheduled, in_progress, verifying, and completed.",
          type: "string",
          required: false,
        },
        impact_override: {
          name: "Impact Override",
          description: "value to override calculated impact value",
          type: "string",
          required: false,
        },
        scheduled_for: {
          name: "Scheduled For",
          description: "The timestamp the incident is scheduled for.",
          type: "string",
          required: false,
        },
        scheduled_until: {
          name: "Scheduled Until",
          description: "The timestamp the incident is scheduled until.",
          type: "string",
          required: false,
        },
        scheduled_remind_prior: {
          name: "Scheduled Remind Prior",
          description:
            "Controls whether to remind subscribers prior to scheduled incidents.",
          type: "boolean",
          required: false,
        },
        auto_transition_to_maintenance_state: {
          name: "Auto Transition To Maintenance State",
          description:
            "Controls whether change components status to under_maintenance once scheduled maintenance is in progress.",
          type: "boolean",
          required: false,
        },
        auto_transition_to_operational_state: {
          name: "Auto Transition To Operational State",
          description:
            "Controls whether change components status to operational once scheduled maintenance completes.",
          type: "boolean",
          required: false,
        },
        scheduled_auto_in_progress: {
          name: "Scheduled Auto In Progress",
          description:
            "Controls whether the incident is scheduled to automatically change to in progress.",
          type: "boolean",
          required: false,
        },
        scheduled_auto_completed: {
          name: "Scheduled Auto Completed",
          description:
            "Controls whether the incident is scheduled to automatically change to complete.",
          type: "boolean",
          required: false,
        },
        auto_transition_deliver_notifications_at_start: {
          name: "Auto Transition Deliver Notifications At Start",
          description:
            "Controls whether send notification when scheduled maintenances auto transition to started.",
          type: "boolean",
          required: false,
        },
        auto_transition_deliver_notifications_at_end: {
          name: "Auto Transition Deliver Notifications At End",
          description:
            "Controls whether send notification when scheduled maintenances auto transition to completed.",
          type: "boolean",
          required: false,
        },
        reminder_intervals: {
          name: "Reminder Intervals",
          description:
            'Custom reminder intervals for unresolved/open incidents. Not applicable for <strong>Scheduled maintenance</strong><br>There are 4 possible states for reminder_intervals:<br><strong>DEFAULT:</strong> NULL, representing a default behavior with intervals [3, 6, 12, 24].<br><strong>AFTER:</strong> A serialized array of strictly increasing intervals, each integer ranges from [1-24] (inclusive). Ex "[1, 5, 7, 10]"<br><strong>EVERY:</strong> An integer in the range [1-24] as a string, representing equal intervals. Ex "4" for [4, 8, 12, 16, 20, 24]<br><strong>OFF:</strong> A serialized empty array, for example, "[]", meaning no reminder notifications will be sent.',
          type: "string",
          required: false,
        },
        metadata: {
          name: "Metadata",
          description:
            "Attach a json object to the incident. All top-level values in the object must also be objects.",
          type: {
            type: "object",
            description:
              "Attach a json object to the incident. All top-level values in the object must also be objects.",
          },
          required: false,
        },
        deliver_notifications: {
          name: "Deliver Notifications",
          description:
            "Deliver notifications to subscribers if this is true. If this is false, create an incident without notifying customers.",
          type: "boolean",
          required: false,
        },
        auto_tweet_at_beginning: {
          name: "Auto Tweet At Beginning",
          description:
            "Controls whether tweet automatically when scheduled maintenance starts.",
          type: "boolean",
          required: false,
        },
        auto_tweet_on_completion: {
          name: "Auto Tweet On Completion",
          description:
            "Controls whether tweet automatically when scheduled maintenance completes.",
          type: "boolean",
          required: false,
        },
        auto_tweet_on_creation: {
          name: "Auto Tweet On Creation",
          description:
            "Controls whether tweet automatically when scheduled maintenance is created.",
          type: "boolean",
          required: false,
        },
        auto_tweet_one_hour_before: {
          name: "Auto Tweet One Hour Before",
          description:
            "Controls whether tweet automatically one hour before scheduled maintenance starts.",
          type: "boolean",
          required: false,
        },
        backfill_date: {
          name: "Backfill Date",
          description: "TimeStamp when incident was backfilled.",
          type: "string",
          required: false,
        },
        backfilled: {
          name: "Backfilled",
          description:
            "Controls whether incident is backfilled. If true, components cannot be specified.",
          type: "boolean",
          required: false,
        },
        body: {
          name: "Body",
          description:
            "The initial message, created as the first incident update. There is a maximum limit of 25000 characters",
          type: "string",
          required: false,
        },
        components: {
          name: "Components",
          description: "Map of status changes to apply to affected components",
          type: {
            type: "object",
            description:
              "Map of status changes to apply to affected components",
            properties: {
              c7n92nqpyjy6: {
                type: "string",
                description:
                  "Map of status changes to apply to affected components",
                enum: [
                  "operational",
                  "under_maintenance",
                  "degraded_performance",
                  "partial_outage",
                  "major_outage",
                  "",
                ],
              },
            },
          },
          required: false,
        },
        component_ids: {
          name: "Component IDs",
          description: "List of component_ids affected by this incident",
          type: ["string"],
          required: false,
        },
        scheduled_auto_transition: {
          name: "Scheduled Auto Transition",
          description:
            "Same as :scheduled_auto_transition_in_progress. Controls whether the incident is scheduled to automatically change to in progress.",
          type: "boolean",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}`;

        // Build request body
        const incident: any = {};
        if (config.name !== undefined) incident.name = config.name;
        if (config.status !== undefined) incident.status = config.status;
        if (config.impact_override !== undefined)
          incident.impact_override = config.impact_override;
        if (config.scheduled_for !== undefined)
          incident.scheduled_for = config.scheduled_for;
        if (config.scheduled_until !== undefined)
          incident.scheduled_until = config.scheduled_until;
        if (config.scheduled_remind_prior !== undefined)
          incident.scheduled_remind_prior = config.scheduled_remind_prior;
        if (config.auto_transition_to_maintenance_state !== undefined)
          incident.auto_transition_to_maintenance_state =
            config.auto_transition_to_maintenance_state;
        if (config.auto_transition_to_operational_state !== undefined)
          incident.auto_transition_to_operational_state =
            config.auto_transition_to_operational_state;
        if (config.scheduled_auto_in_progress !== undefined)
          incident.scheduled_auto_in_progress =
            config.scheduled_auto_in_progress;
        if (config.scheduled_auto_completed !== undefined)
          incident.scheduled_auto_completed = config.scheduled_auto_completed;
        if (config.auto_transition_deliver_notifications_at_start !== undefined)
          incident.auto_transition_deliver_notifications_at_start =
            config.auto_transition_deliver_notifications_at_start;
        if (config.auto_transition_deliver_notifications_at_end !== undefined)
          incident.auto_transition_deliver_notifications_at_end =
            config.auto_transition_deliver_notifications_at_end;
        if (config.reminder_intervals !== undefined)
          incident.reminder_intervals = config.reminder_intervals;
        if (config.metadata !== undefined) incident.metadata = config.metadata;
        if (config.deliver_notifications !== undefined)
          incident.deliver_notifications = config.deliver_notifications;
        if (config.auto_tweet_at_beginning !== undefined)
          incident.auto_tweet_at_beginning = config.auto_tweet_at_beginning;
        if (config.auto_tweet_on_completion !== undefined)
          incident.auto_tweet_on_completion = config.auto_tweet_on_completion;
        if (config.auto_tweet_on_creation !== undefined)
          incident.auto_tweet_on_creation = config.auto_tweet_on_creation;
        if (config.auto_tweet_one_hour_before !== undefined)
          incident.auto_tweet_one_hour_before =
            config.auto_tweet_one_hour_before;
        if (config.backfill_date !== undefined)
          incident.backfill_date = config.backfill_date;
        if (config.backfilled !== undefined)
          incident.backfilled = config.backfilled;
        if (config.body !== undefined) incident.body = config.body;
        if (config.components !== undefined)
          incident.components = config.components;
        if (config.component_ids !== undefined)
          incident.component_ids = config.component_ids;
        if (config.scheduled_auto_transition !== undefined)
          incident.scheduled_auto_transition = config.scheduled_auto_transition;
        const body = { incident };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to update an incident: ${errorMessage}`);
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
            description: "Controls whether the incident will have postmortem.",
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
};
