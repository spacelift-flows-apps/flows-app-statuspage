import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const addAPageAccessUser: AppBlock = {
  name: "Add a page access user",
  description: "Add a page access user",
  category: "Page Access Users",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        external_login: {
          name: "External Login",
          description: 'IDP login user id. Key is typically "uid".',
          type: "string",
          required: false,
        },
        email: {
          name: "Email",
          description: "The email",
          type: "string",
          required: false,
        },
        page_access_group_ids: {
          name: "Page Access Group IDs",
          description: "The page_access_group_ids",
          type: ["string"],
          required: false,
        },
        subscribe_to_components: {
          name: "Subscribe To Components",
          description: "The subscribe_to_components",
          type: "boolean",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/page_access_users`;

        // Build request body
        const page_access_user: any = {};
        if (config.external_login !== undefined)
          page_access_user.external_login = config.external_login;
        if (config.email !== undefined) page_access_user.email = config.email;
        if (config.page_access_group_ids !== undefined)
          page_access_user.page_access_group_ids = config.page_access_group_ids;
        if (config.subscribe_to_components !== undefined)
          page_access_user.subscribe_to_components =
            config.subscribe_to_components;
        const body = { page_access_user };

        try {
          const result = await client.post(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to add a page access user: ${errorMessage}`);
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
        description: "Delete metric for page access user",
        properties: {
          id: {
            type: "string",
            description: "Page Access User Identifier",
          },
          page_id: {
            type: "string",
          },
          email: {
            type: "string",
          },
          external_login: {
            type: "string",
            description: 'IDP login user id. Key is typically "uid".',
          },
          page_access_group_id: {
            type: "string",
          },
          page_access_group_ids: {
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
