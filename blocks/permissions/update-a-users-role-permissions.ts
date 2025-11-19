import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAUsersRolePermissions: AppBlock = {
  name: "Update a user's role permissions",
  description: "Update a user's role permissions",
  category: "permissions",

  inputs: {
    default: {
      config: {
        organization_id: {
          name: "Organization ID",
          description: "Organization Identifier",
          type: "string",
          required: true,
        },
        user_id: {
          name: "User ID",
          description: "User identifier",
          type: "string",
          required: true,
        },
        page_id: {
          name: "Page ID",
          description: "The page_id",
          type: {
            type: "object",
            properties: {
              page_configuration: {
                type: "boolean",
                description:
                  "Whether or not user should have page configuration role. This field will only be present for pages with Role Based Access Control.",
              },
              incident_manager: {
                type: "boolean",
                description:
                  "Whether or not user should have incident manager role. This field will only be present for pages with Role Based Access Control.",
              },
              maintenance_manager: {
                type: "boolean",
                description:
                  "Whether or not user should have maintenance manager role. This field will only be present for pages with Role Based Access Control.",
              },
            },
          },
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/organizations/${config.organization_id}/permissions/${config.user_id}`;

        // Build request body
        const pages: any = {};
        if (config.page_id !== undefined) pages.page_id = config.page_id;
        const body = { pages };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to update a user's role permissions: ${errorMessage}`,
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
        description: "Get a user's permissions",
        properties: {
          data: {
            type: "object",
            properties: {
              user_id: {
                type: "string",
                description: "User identifier",
              },
              pages: {
                type: "object",
                description: "Pages accessible by the user.",
                properties: {
                  page_id: {
                    type: "string",
                    description: "Page identifier",
                  },
                  page_configuration: {
                    type: "boolean",
                    description:
                      "User has page configuration role. This field will only be present if the organization has Role Based Access Control.",
                  },
                  incident_manager: {
                    type: "boolean",
                    description:
                      "User has incident manager role. This field will only be present if the organization has Role Based Access Control.",
                  },
                  maintenance_manager: {
                    type: "boolean",
                    description:
                      "User has maintenance manager role. This field will only be present if the organization has Role Based Access Control.",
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
