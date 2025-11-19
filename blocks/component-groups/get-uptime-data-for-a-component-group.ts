import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getUptimeDataForAComponentGroup: AppBlock = {
  name: "Get uptime data for a component group",
  description: "Get uptime data for a component group",
  category: "Component Groups",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        id: {
          name: "ID",
          description: "Component group identifier",
          type: "string",
          required: true,
        },
        skip_related_events: {
          name: "Skip Related Events",
          description:
            "Skips supplying the related events data along with the component uptime data.",
          type: "boolean",
          required: false,
        },
        start: {
          name: "Start",
          description:
            "The start date for uptime calculation (defaults to the date of the component in the group with the earliest start_date, or 90 days ago, whichever is more recent).\nThe maximum supported date range is six calendar months. If the year is given, the date defaults to the first day of the year.\nIf the year and month are given, the start date defaults to the first day of that month.\nThe earliest supported date is January 1, 1970.\n",
          type: "string",
          required: false,
        },
        end: {
          name: "End",
          description:
            "The end date for uptime calculation (defaults to today in the page's time zone). The maximum supported date range is six calendar months.\nIf the year is given, the date defaults to the last day of the year. If the year and month are given, the date defaults to the last day of that month.\nThe earliest supported date is January 1, 1970.\n",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/component-groups/${config.id}/uptime`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.skip_related_events !== undefined)
          queryParams.append(
            "skip_related_events",
            String(config.skip_related_events),
          );
        if (config.start !== undefined)
          queryParams.append("start", String(config.start));
        if (config.end !== undefined)
          queryParams.append("end", String(config.end));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get uptime data for a component group: ${errorMessage}`,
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
        description:
          "Get uptime data for a component group that has uptime showcase enabled for at least one component.",
        properties: {
          range_start: {
            type: "string",
            description:
              "Start date used for uptime calculation (see the warnings field in the response if this value does not match the start parameter you provided).",
          },
          range_end: {
            type: "string",
            description:
              "End date used for uptime calculation (see the warnings field in the response if this value does not match the end parameter you provided).",
          },
          uptime_percentage: {
            type: "number",
            description: "Uptime percentage for a component",
          },
          major_outage: {
            type: "integer",
            description: "Seconds of major outage",
          },
          partial_outage: {
            type: "integer",
            description: "Seconds of partial outage",
          },
          warnings: {
            type: "string",
            description:
              "Warning messages related to the uptime query that may occur",
          },
          id: {
            type: "string",
            description: "Component group identifier",
          },
          name: {
            type: "string",
            description: "Component group display name",
          },
          related_events: {
            type: "object",
            description: "Related incidents by component",
            properties: {
              component_id: {
                type: "string",
                description: "Component identifier",
              },
              incidents: {
                type: "object",
                description: "Related incidents",
                properties: {
                  id: {
                    type: "string",
                    description: "Incident identifier",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
