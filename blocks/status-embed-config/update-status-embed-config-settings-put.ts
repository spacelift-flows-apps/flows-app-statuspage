import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateStatusEmbedConfigSettingsPut: AppBlock = {
  name: "Update status embed config settings",
  description: "Update status embed config settings",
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
        position: {
          name: "Position",
          description: "Corner where status embed iframe will appear on page",
          type: "string",
          required: false,
        },
        incident_background_color: {
          name: "Incident Background Color",
          description:
            "Color of status embed iframe background when displaying incident",
          type: "string",
          required: false,
        },
        incident_text_color: {
          name: "Incident Text Color",
          description:
            "Color of status embed iframe text when displaying incident",
          type: "string",
          required: false,
        },
        maintenance_background_color: {
          name: "Maintenance Background Color",
          description:
            "Color of status embed iframe background when displaying maintenance",
          type: "string",
          required: false,
        },
        maintenance_text_color: {
          name: "Maintenance Text Color",
          description:
            "Color of status embed iframe text when displaying maintenance",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/status_embed_config`;

        // Build request body
        const status_embed_config: any = {};
        if (config.position !== undefined)
          status_embed_config.position = config.position;
        if (config.incident_background_color !== undefined)
          status_embed_config.incident_background_color =
            config.incident_background_color;
        if (config.incident_text_color !== undefined)
          status_embed_config.incident_text_color = config.incident_text_color;
        if (config.maintenance_background_color !== undefined)
          status_embed_config.maintenance_background_color =
            config.maintenance_background_color;
        if (config.maintenance_text_color !== undefined)
          status_embed_config.maintenance_text_color =
            config.maintenance_text_color;
        const body = { status_embed_config };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to update status embed config settings: ${errorMessage}`,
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
