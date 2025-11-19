import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const replaceComponentsForAPageAccessGroup: AppBlock = {
  name: "Replace components for a page access group",
  description: "Replace components for a page access group",
  category: "Page Access Group Components",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        page_access_group_id: {
          name: "Page Access Group ID",
          description: "Page Access Group Identifier",
          type: "string",
          required: true,
        },
        component_ids: {
          name: "Component IDs",
          description:
            "List of components codes to set on the page access group",
          type: ["string"],
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/page_access_groups/${config.page_access_group_id}/components`;

        // Build request body
        const body: any = {};
        if (config.component_ids !== undefined)
          body.component_ids = config.component_ids;

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to replace components for a page access group: ${errorMessage}`,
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
        description: "Remove a component from a page access group",
        properties: {
          id: {
            type: "string",
            description: "Page Access Group Identifier",
          },
          page_id: {
            type: "string",
            description: "Page Identifier.",
          },
          name: {
            type: "string",
            description: "Name for this Group.",
          },
          page_access_user_ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          external_identifier: {
            type: "string",
            description: "Associates group with external group.",
          },
          metric_ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          component_ids: {
            type: "array",
            items: {
              type: "string",
            },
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
