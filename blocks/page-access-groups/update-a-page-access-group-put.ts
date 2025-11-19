import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAPageAccessGroupPut: AppBlock = {
  name: "Update a page access group",
  description: "Update a page access group",
  category: "Page Access Groups",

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
        name: {
          name: "Name",
          description: "Name for this Group.",
          type: "string",
          required: false,
        },
        external_identifier: {
          name: "External Identifier",
          description: "Associates group with external group.",
          type: "string",
          required: false,
        },
        component_ids: {
          name: "Component IDs",
          description: "The component_ids",
          type: ["string"],
          required: false,
        },
        metric_ids: {
          name: "Metric IDs",
          description: "The metric_ids",
          type: ["string"],
          required: false,
        },
        page_access_user_ids: {
          name: "Page Access User IDs",
          description: "The page_access_user_ids",
          type: ["string"],
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/page_access_groups/${config.page_access_group_id}`;

        // Build request body
        const page_access_group: any = {};
        if (config.name !== undefined) page_access_group.name = config.name;
        if (config.external_identifier !== undefined)
          page_access_group.external_identifier = config.external_identifier;
        if (config.component_ids !== undefined)
          page_access_group.component_ids = config.component_ids;
        if (config.metric_ids !== undefined)
          page_access_group.metric_ids = config.metric_ids;
        if (config.page_access_user_ids !== undefined)
          page_access_group.page_access_user_ids = config.page_access_user_ids;
        const body = { page_access_group };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to update a page access group: ${errorMessage}`,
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
