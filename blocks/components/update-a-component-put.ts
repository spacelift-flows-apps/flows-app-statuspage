import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAComponentPut: AppBlock = {
  name: "Update a component",
  description: "Update a component",
  category: "Components",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        component_id: {
          name: "Component ID",
          description: "Component identifier",
          type: "string",
          required: true,
        },
        description: {
          name: "Description",
          description: "More detailed description for component",
          type: "string",
          required: false,
        },
        status: {
          name: "Status",
          description: "Status of component",
          type: "string",
          required: false,
        },
        name: {
          name: "Name",
          description: "Display name for component",
          type: "string",
          required: false,
        },
        only_show_if_degraded: {
          name: "Only Show If Degraded",
          description: "Requires a special feature flag to be enabled",
          type: "boolean",
          required: false,
        },
        group_id: {
          name: "Group ID",
          description: "Component Group identifier",
          type: "string",
          required: false,
        },
        showcase: {
          name: "Showcase",
          description: "Should this component be showcased",
          type: "boolean",
          required: false,
        },
        start_date: {
          name: "Start Date",
          description: "The date this component started being used",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/components/${config.component_id}`;

        // Build request body
        const component: any = {};
        if (config.description !== undefined)
          component.description = config.description;
        if (config.status !== undefined) component.status = config.status;
        if (config.name !== undefined) component.name = config.name;
        if (config.only_show_if_degraded !== undefined)
          component.only_show_if_degraded = config.only_show_if_degraded;
        if (config.group_id !== undefined) component.group_id = config.group_id;
        if (config.showcase !== undefined) component.showcase = config.showcase;
        if (config.start_date !== undefined)
          component.start_date = config.start_date;
        const body = { component };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to update a component: ${errorMessage}`);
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
};
