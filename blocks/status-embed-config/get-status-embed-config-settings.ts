import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getStatusEmbedConfigSettings: AppBlock = {
  name: "Get status embed config settings",
  description: "Get status embed config settings",
  category: "Status Embed Config",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/status_embed_config`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get status embed config settings: ${errorMessage}`,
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
        description: "Update status embed config settings",
        properties: {
          page_id: {
            type: "string",
            description: "Page identifier",
          },
          position: {
            type: "string",
            description: "Corner where status embed iframe will appear on page",
          },
          incident_background_color: {
            type: "string",
            description:
              "Color of status embed iframe background when displaying incident",
          },
          incident_text_color: {
            type: "string",
            description:
              "Color of status embed iframe text when displaying incident",
          },
          maintenance_background_color: {
            type: "string",
            description:
              "Color of status embed iframe background when displaying maintenance",
          },
          maintenance_text_color: {
            type: "string",
            description:
              "Color of status embed iframe text when displaying maintenance",
          },
        },
      },
    },
  },
};
