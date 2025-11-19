import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const publishPostmortem: AppBlock = {
  name: "Publish Postmortem",
  description: "Publish Postmortem",
  category: "Incident Postmortem",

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
        notify_twitter: {
          name: "Notify Twitter",
          description: "Whether to notify Twitter followers",
          type: "boolean",
          required: false,
        },
        notify_subscribers: {
          name: "Notify Subscribers",
          description: "Whether to notify e-mail subscribers",
          type: "boolean",
          required: false,
        },
        custom_tweet: {
          name: "Custom Tweet",
          description: "Custom postmortem tweet to publish",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}/postmortem/publish`;

        // Build request body
        const postmortem: any = {};
        if (config.notify_twitter !== undefined)
          postmortem.notify_twitter = config.notify_twitter;
        if (config.notify_subscribers !== undefined)
          postmortem.notify_subscribers = config.notify_subscribers;
        if (config.custom_tweet !== undefined)
          postmortem.custom_tweet = config.custom_tweet;
        const body = { postmortem };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to publish postmortem: ${errorMessage}`);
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
        description: "Revert Postmortem",
        properties: {
          preview_key: {
            type: "string",
            description: "Preview Key",
          },
          body: {
            type: "string",
            description: "Postmortem body",
          },
          body_updated_at: {
            type: "string",
          },
          body_draft: {
            type: "string",
            description: "Body draft",
          },
          body_draft_updated_at: {
            type: "string",
          },
          published_at: {
            type: "string",
          },
          notify_subscribers: {
            type: "boolean",
            description: "Should email subscribers be notified.",
          },
          notify_twitter: {
            type: "boolean",
            description: "Should Twitter followers be notified.",
          },
          custom_tweet: {
            type: "string",
            description: "Custom tweet for Incident Postmortem",
          },
          created_at: {
            type: "string",
          },
          updated_at: {
            type: "string",
          },
        },
      },
    },
  },
};
