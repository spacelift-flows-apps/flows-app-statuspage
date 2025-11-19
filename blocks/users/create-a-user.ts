import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const createAUser: AppBlock = {
  name: "Create a user",
  description: "Create a user",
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
        email: {
          name: "Email",
          description: "Email address for the team member",
          type: "string",
          required: false,
        },
        password: {
          name: "Password",
          description: "Password the team member uses to access the site",
          type: "string",
          required: false,
        },
        first_name: {
          name: "First Name",
          description: "The first_name",
          type: "string",
          required: false,
        },
        last_name: {
          name: "Last Name",
          description: "The last_name",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/organizations/${config.organization_id}/users`;

        // Build request body
        const user: any = {};
        if (config.email !== undefined) user.email = config.email;
        if (config.password !== undefined) user.password = config.password;
        if (config.first_name !== undefined)
          user.first_name = config.first_name;
        if (config.last_name !== undefined) user.last_name = config.last_name;
        const body = { user };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to create a user: ${errorMessage}`);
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
