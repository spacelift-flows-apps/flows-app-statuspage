import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfPageAccessGroups: AppBlock = {
  name: "Get a list of page access groups",
  description: "Get a list of page access groups",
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
        page: {
          name: "Page",
          description:
            "Page offset to fetch. Beginning February 28, 2023, this endpoint will return paginated data even if this query parameter is not provided.",
          type: "number",
          required: false,
        },
        per_page: {
          name: "Per Page",
          description:
            "Number of results to return per page. Beginning February 28, 2023, a default and maximum limit of 100 will be imposed and this endpoint will return paginated data even if this query parameter is not provided.",
          type: "number",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/page_access_groups`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.page !== undefined)
          queryParams.append("page", String(config.page));
        if (config.per_page !== undefined)
          queryParams.append("per_page", String(config.per_page));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a list of page access groups: ${errorMessage}`,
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
        type: "array",
        items: {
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
  },
};
