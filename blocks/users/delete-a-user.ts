import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const deleteAUser: AppBlock = {
  name: "Delete a user",
  description: "Delete a user",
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
          description: "User Identifier",
          type: "string",
          required: true,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/organizations/${config.organization_id}/users/${config.user_id}`;

        try {
          const result = await client.delete(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to delete a user: ${errorMessage}`);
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
        description: "Get a list of users",
        properties: {
          id: {
            type: "string",
            description: "User identifier",
          },
          organization_id: {
            type: "string",
            description: "Organization identifier",
          },
          email: {
            type: "string",
            description: "Email address for the team member",
          },
          first_name: {
            type: "string",
          },
          last_name: {
            type: "string",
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
