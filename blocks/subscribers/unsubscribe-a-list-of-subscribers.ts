import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const unsubscribeAListOfSubscribers: AppBlock = {
  name: "Unsubscribe a list of subscribers",
  description: "Unsubscribe a list of subscribers",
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
        subscribers: {
          name: "Subscribers",
          description:
            'The array of subscriber codes to unsubscribe (limited to 100), or "all" to unsubscribe all subscribers if the number of subscribers is less than 100.',
          type: "string",
          required: false,
        },
        type: {
          name: "Type",
          description:
            "If this is present, only unsubscribe subscribers of this type.",
          type: "string",
          required: false,
        },
        state: {
          name: "State",
          description:
            'If this is present, only unsubscribe subscribers in this state. Specify state "all" to unsubscribe subscribers in any states.',
          type: "string",
          required: false,
        },
        skip_unsubscription_notification: {
          name: "Skip Unsubscription Notification",
          description:
            "If skip_unsubscription_notification is true, the subscribers do not receive any notifications when they are unsubscribed.",
          type: "boolean",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers/unsubscribe`;

        // Build request body
        const body: any = {};
        if (config.subscribers !== undefined)
          body.subscribers = config.subscribers;
        if (config.type !== undefined) body.type = config.type;
        if (config.state !== undefined) body.state = config.state;
        if (config.skip_unsubscription_notification !== undefined)
          body.skip_unsubscription_notification =
            config.skip_unsubscription_notification;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to unsubscribe a list of subscribers: ${errorMessage}`,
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
        properties: {
          success: {
            type: "boolean",
            description: "Whether the operation was successful",
          },
        },
      },
    },
  },
};
