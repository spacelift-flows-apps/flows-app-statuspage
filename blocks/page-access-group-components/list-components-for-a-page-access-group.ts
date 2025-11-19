import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const listComponentsForAPageAccessGroup: AppBlock = {
  name: "List components for a page access group",
  description: "List components for a page access group",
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
        let path = `/pages/${config.page_id}/page_access_groups/${config.page_access_group_id}/components`;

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
            `Failed to list components for a page access group: ${errorMessage}`,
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
          description: "Add page access groups to a component",
          properties: {
            id: {
              type: "string",
              description: "Identifier for component",
            },
            page_id: {
              type: "string",
              description: "Page identifier",
            },
            group_id: {
              type: "string",
              description: "Component Group identifier",
            },
            created_at: {
              type: "string",
            },
            updated_at: {
              type: "string",
            },
            group: {
              type: "boolean",
              description: "Is this component a group",
            },
            name: {
              type: "string",
              description: "Display name for component",
            },
            description: {
              type: "string",
              description: "More detailed description for component",
            },
            position: {
              type: "integer",
              description: "Order the component will appear on the page",
            },
            status: {
              type: "string",
              description: "Status of component",
              enum: [
                "operational",
                "under_maintenance",
                "degraded_performance",
                "partial_outage",
                "major_outage",
                "",
              ],
            },
            showcase: {
              type: "boolean",
              description: "Should this component be showcased",
            },
            only_show_if_degraded: {
              type: "boolean",
              description: "Requires a special feature flag to be enabled",
            },
            automation_email: {
              type: "string",
              description: "Requires a special feature flag to be enabled",
            },
            start_date: {
              type: "string",
              description: "The date this component started being used",
            },
          },
        },
      },
    },
  },
};
