import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAPreviousIncidentUpdatePut: AppBlock = {
  name: "Update a previous incident update",
  description: "Update a previous incident update",
  category: "Incident Updates",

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
        incident_update_id: {
          name: "Incident Update ID",
          description: "Incident Update Identifier",
          type: "string",
          required: true,
        },
        wants_twitter_update: {
          name: "Wants Twitter Update",
          description: "Controls whether to create twitter update.",
          type: "boolean",
          required: false,
        },
        body: {
          name: "Body",
          description: "Incident update body.",
          type: "string",
          required: false,
        },
        display_at: {
          name: "Display At",
          description: "Timestamp when incident update is happened.",
          type: "string",
          required: false,
        },
        deliver_notifications: {
          name: "Deliver Notifications",
          description: "Controls whether to delivery notifications.",
          type: "boolean",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}/incident_updates/${config.incident_update_id}`;

        // Build request body
        const incident_update: any = {};
        if (config.wants_twitter_update !== undefined)
          incident_update.wants_twitter_update = config.wants_twitter_update;
        if (config.body !== undefined) incident_update.body = config.body;
        if (config.display_at !== undefined)
          incident_update.display_at = config.display_at;
        if (config.deliver_notifications !== undefined)
          incident_update.deliver_notifications = config.deliver_notifications;
        const body = { incident_update };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to update a previous incident update: ${errorMessage}`,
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
            description: "Tweet identifier associated to this incident update.",
          },
          twitter_updated_at: {
            type: "string",
            description: "The timestamp when twitter updated at.",
          },
          updated_at: {
            type: "string",
            description: "The timestamp when the incident update is updated.",
          },
          wants_twitter_update: {
            type: "boolean",
            description: "Controls whether to create twitter update.",
          },
        },
      },
    },
  },
};
