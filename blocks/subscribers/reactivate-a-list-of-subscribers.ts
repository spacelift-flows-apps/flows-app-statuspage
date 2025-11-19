import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const reactivateAListOfSubscribers: AppBlock = {
  name: "Reactivate a list of subscribers",
  description: "Reactivate a list of subscribers",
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
            'The array of quarantined subscriber codes to reactivate, or "all" to reactivate all quarantined subscribers.',
          type: "string",
          required: false,
        },
        type: {
          name: "Type",
          description:
            "If this is present, only reactivate subscribers of this type.",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers/reactivate`;

        // Build request body
        const body: any = {};
        if (config.subscribers !== undefined)
          body.subscribers = config.subscribers;
        if (config.type !== undefined) body.type = config.type;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to reactivate a list of subscribers: ${errorMessage}`,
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
