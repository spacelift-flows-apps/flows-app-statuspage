import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createASubscriber: AppBlock = {
  name: "Create a subscriber",
  description: "Create a subscriber",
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
        email: {
          name: "Email",
          description:
            "The email address for creating Email and Webhook subscribers.",
          type: "string",
          required: false,
        },
        endpoint: {
          name: "Endpoint",
          description: "The endpoint URI for creating Webhook subscribers.",
          type: "string",
          required: false,
        },
        phone_country: {
          name: "Phone Country",
          description:
            "The two-character country where the phone number is located to use for the new SMS subscriber.",
          type: "string",
          required: false,
        },
        phone_number: {
          name: "Phone Number",
          description:
            "The phone number (as you would dial from the phone_country) to use for the new SMS subscriber.",
          type: "string",
          required: false,
        },
        skip_confirmation_notification: {
          name: "Skip Confirmation Notification",
          description:
            "If skip_confirmation_notification is true, the subscriber does not receive any notifications when their subscription changes.  Email subscribers will be automatically opted in. This option is only available for paid pages. This option has no effect for trial customers.",
          type: "boolean",
          required: false,
        },
        page_access_user: {
          name: "Page Access User",
          description:
            "The code of the page access user to which the subscriber belongs.",
          type: "string",
          required: false,
        },
        component_ids: {
          name: "Component IDs",
          description:
            "A list of component ids for which the subscriber should recieve updates for. Components must be an array with at least one element if it is passed at all. Each component must belong to the page indicated in the path.",
          type: ["string"],
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers`;

        // Build request body
        const subscriber: any = {};
        if (config.email !== undefined) subscriber.email = config.email;
        if (config.endpoint !== undefined)
          subscriber.endpoint = config.endpoint;
        if (config.phone_country !== undefined)
          subscriber.phone_country = config.phone_country;
        if (config.phone_number !== undefined)
          subscriber.phone_number = config.phone_number;
        if (config.skip_confirmation_notification !== undefined)
          subscriber.skip_confirmation_notification =
            config.skip_confirmation_notification;
        if (config.page_access_user !== undefined)
          subscriber.page_access_user = config.page_access_user;
        if (config.component_ids !== undefined)
          subscriber.component_ids = config.component_ids;
        const body = { subscriber };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to create a subscriber: ${errorMessage}`);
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
