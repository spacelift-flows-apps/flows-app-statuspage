import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createAMetricForAMetricProvider: AppBlock = {
  name: "Create a metric for a metric provider",
  description: "Create a metric for a metric provider",
  category: "Metrics",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        metrics_provider_id: {
          name: "Metrics Provider ID",
          description: "Metric Provider Identifier",
          type: "string",
          required: true,
        },
        name: {
          name: "Name",
          description: "Name of metric",
          type: "string",
          required: false,
        },
        metric_identifier: {
          name: "Metric Identifier",
          description:
            "The identifier used to look up the metric data from the provider",
          type: "string",
          required: false,
        },
        transform: {
          name: "Transform",
          description:
            'The transform to apply to metric before pulling into Statuspage. One of: "average", "count", "max", "min", or "sum"',
          type: "string",
          required: false,
        },
        application_id: {
          name: "Application ID",
          description:
            "The Identifier for new relic application. Required in the case of NewRelic only",
          type: "string",
          required: false,
        },
        suffix: {
          name: "Suffix",
          description: "Suffix to describe the units on the graph",
          type: "string",
          required: false,
        },
        y_axis_min: {
          name: "Y Axis Min",
          description: "The lower bound of the y axis",
          type: "number",
          required: false,
        },
        y_axis_max: {
          name: "Y Axis Max",
          description: "The upper bound of the y axis",
          type: "number",
          required: false,
        },
        y_axis_hidden: {
          name: "Y Axis Hidden",
          description: "Should the values on the y axis be hidden on render",
          type: "boolean",
          required: false,
        },
        display: {
          name: "Display",
          description: "Should the metric be displayed",
          type: "boolean",
          required: false,
        },
        decimal_places: {
          name: "Decimal Places",
          description: "How many decimal places to render on the graph",
          type: "number",
          required: false,
        },
        tooltip_description: {
          name: "Tooltip Description",
          description: "The tooltip_description",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/metrics_providers/${config.metrics_provider_id}/metrics`;

        // Build request body
        const metric: any = {};
        if (config.name !== undefined) metric.name = config.name;
        if (config.metric_identifier !== undefined)
          metric.metric_identifier = config.metric_identifier;
        if (config.transform !== undefined) metric.transform = config.transform;
        if (config.application_id !== undefined)
          metric.application_id = config.application_id;
        if (config.suffix !== undefined) metric.suffix = config.suffix;
        if (config.y_axis_min !== undefined)
          metric.y_axis_min = config.y_axis_min;
        if (config.y_axis_max !== undefined)
          metric.y_axis_max = config.y_axis_max;
        if (config.y_axis_hidden !== undefined)
          metric.y_axis_hidden = config.y_axis_hidden;
        if (config.display !== undefined) metric.display = config.display;
        if (config.decimal_places !== undefined)
          metric.decimal_places = config.decimal_places;
        if (config.tooltip_description !== undefined)
          metric.tooltip_description = config.tooltip_description;
        const body = { metric };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to create a metric for a metric provider: ${errorMessage}`,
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
            description: "Should the values on the y axis be hidden on render",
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
};
