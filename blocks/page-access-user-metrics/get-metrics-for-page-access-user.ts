import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getMetricsForPageAccessUser: AppBlock = {
  name: "Get metrics for page access user",
  description: "Get metrics for page access user",
  category: "Page Access User Metrics",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        page_access_user_id: {
          name: "Page Access User ID",
          description: "Page Access User Identifier",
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
        let path = `/pages/${config.page_id}/page_access_users/${config.page_access_user_id}/metrics`;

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
            `Failed to get metrics for page access user: ${errorMessage}`,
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
          description: "Create a metric for a metric provider",
          properties: {
            id: {
              type: "string",
              description: "Metric identifier",
            },
            metrics_provider_id: {
              type: "string",
              description: "Metric Provider identifier",
            },
            metric_identifier: {
              type: "string",
              description:
                "Metric Display identifier used to look up the metric data from the provider",
            },
            name: {
              type: "string",
              description: "Name of metric",
            },
            display: {
              type: "boolean",
              description: "Should the metric be displayed",
            },
            tooltip_description: {
              type: "string",
            },
            backfilled: {
              type: "boolean",
            },
            y_axis_min: {
              type: "number",
            },
            y_axis_max: {
              type: "number",
            },
            y_axis_hidden: {
              type: "boolean",
              description:
                "Should the values on the y axis be hidden on render",
            },
            suffix: {
              type: "string",
              description: "Suffix to describe the units on the graph",
            },
            decimal_places: {
              type: "integer",
            },
            most_recent_data_at: {
              type: "string",
            },
            created_at: {
              type: "string",
            },
            updated_at: {
              type: "string",
            },
            last_fetched_at: {
              type: "string",
            },
            backfill_percentage: {
              type: "integer",
            },
            reference_name: {
              type: "string",
            },
          },
        },
      },
    },
  },
};
