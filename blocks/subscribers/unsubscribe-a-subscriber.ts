import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const unsubscribeASubscriber: AppBlock = {
  name: "Unsubscribe a subscriber",
  description: "Unsubscribe a subscriber",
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
        subscriber_id: {
          name: "Subscriber ID",
          description: "Subscriber Identifier",
          type: "string",
          required: true,
        },
        skip_unsubscription_notification: {
          name: "Skip Unsubscription Notification",
          description:
            "If skip_unsubscription_notification is true, the subscriber does not receive any notifications when they are unsubscribed.",
          type: "boolean",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers/${config.subscriber_id}`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.skip_unsubscription_notification !== undefined)
          queryParams.append(
            "skip_unsubscription_notification",
            String(config.skip_unsubscription_notification),
          );
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.delete(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to unsubscribe a subscriber: ${errorMessage}`,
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
        description: "Get an incident subscriber",
        properties: {
          id: {
            type: "string",
            description: "Subscriber Identifier",
          },
          skip_confirmation_notification: {
            type: "boolean",
            description:
              "If this is true, do not notify the user with changes to their subscription.",
          },
          mode: {
            type: "string",
            description: "The communication mode of the subscriber.",
          },
          email: {
            type: "string",
            description:
              "The email address to use to contact the subscriber. Used for Email and Webhook subscribers.",
          },
          endpoint: {
            type: "string",
            description:
              "The URL where a webhook subscriber elects to receive updates.",
          },
          phone_number: {
            type: "string",
            description: "The phone number used to contact an SMS subscriber",
          },
          phone_country: {
            type: "string",
            description:
              "The two-character country code representing the country of which the phone_number is a part.",
          },
          display_phone_number: {
            type: "string",
            description:
              "A formatted version of the phone_number and phone_country pair, nicely formatted for display.",
          },
          obfuscated_channel_name: {
            type: "string",
            description: "Obfuscated slack channel name",
          },
          workspace_name: {
            type: "string",
            description: "The workspace name of the slack subscriber.",
          },
          quarantined_at: {
            type: "string",
            description:
              "The timestamp when the subscriber was quarantined due to an issue reaching them.",
          },
          purge_at: {
            type: "string",
            description:
              "The timestamp when a quarantined subscriber will be purged (unsubscribed).",
          },
          components: {
            type: "string",
            description:
              "The components for which the subscriber has elected to receive updates.",
          },
          page_access_user_id: {
            type: "string",
            description:
              "The Page Access user this subscriber belongs to (only for audience-specific pages).",
          },
          created_at: {
            type: "string",
          },
        },
      },
    },
  },
};
