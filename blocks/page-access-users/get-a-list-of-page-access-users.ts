import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfPageAccessUsers: AppBlock = {
  name: "Get a list of page access users",
  description: "Get a list of page access users",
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
        email: {
          name: "Email",
          description: "Email address to search for",
          type: "string",
          required: false,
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
        let path = `/pages/${config.page_id}/page_access_users`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.email !== undefined)
          queryParams.append("email", String(config.email));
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
            `Failed to get a list of page access users: ${errorMessage}`,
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
  },
};
