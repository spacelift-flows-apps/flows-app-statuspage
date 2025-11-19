import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAUsersPermissions: AppBlock = {
  name: "Get a user's permissions",
  description: "Get a user's permissions",
  category: "Users",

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
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/organizations/${config.organization_id}/permissions/${config.user_id}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a user's permissions: ${errorMessage}`,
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
