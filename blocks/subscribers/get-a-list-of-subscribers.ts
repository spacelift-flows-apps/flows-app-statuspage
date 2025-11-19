import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfSubscribers: AppBlock = {
  name: "Get a list of subscribers",
  description: "Get a list of subscribers",
  category: "Subscribers",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        q: {
          name: "Q",
          description:
            "If this is specified, search the contact information (email, endpoint, or phone number) for the provided value. This parameter doesn’t support searching for Slack subscribers.",
          type: "string",
          required: false,
        },
        type: {
          name: "Type",
          description:
            "If specified, only return subscribers of the indicated type.",
          type: "string",
          required: false,
        },
        state: {
          name: "State",
          description:
            'If this is present, only return subscribers in this state. Specify state "all" to find subscribers in any states.',
          type: "string",
          required: false,
        },
        limit: {
          name: "Limit",
          description:
            "The maximum number of rows to return. If a text query string is specified (q=), the default and maximum limit is 100. If the text query string is not specified, the default and maximum limit are not set, and not providing a limit will return all the subscribers. Beginning February 28, 2023, a default limit of 100 will be imposed and this endpoint will return paginated data (i.e. will no longer return all subscribers) even if this query parameter is not provided.",
          type: "number",
          required: false,
        },
        page: {
          name: "Page",
          description:
            "The page offset of subscribers. The first page is page 0, the second page 1, etc. This skips page * limit subscribers. Beginning February 28, 2023, this endpoint will return paginated data even if this query parameter is not provided.",
          type: "number",
          required: false,
        },
        sort_field: {
          name: "Sort Field",
          description:
            "The field on which to sort: 'primary' to indicate sorting by the identifying field, 'created_at' for sorting by creation timestamp, 'quarantined_at' for sorting by quarantine timestamp, and 'relevance' which sorts by the relevancy of the search text. 'relevance' is not a valid parameter if no search text is supplied.",
          type: "string",
          required: false,
        },
        sort_direction: {
          name: "Sort Direction",
          description: "The sort direction of the listing.",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/subscribers`;

        // Add query parameters
        const queryParams = new URLSearchParams();
        if (config.q !== undefined) queryParams.append("q", String(config.q));
        if (config.type !== undefined)
          queryParams.append("type", String(config.type));
        if (config.state !== undefined)
          queryParams.append("state", String(config.state));
        if (config.limit !== undefined)
          queryParams.append("limit", String(config.limit));
        if (config.page !== undefined)
          queryParams.append("page", String(config.page));
        if (config.sort_field !== undefined)
          queryParams.append("sort_field", String(config.sort_field));
        if (config.sort_direction !== undefined)
          queryParams.append("sort_direction", String(config.sort_direction));
        if (queryParams.toString()) path += `?${queryParams}`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to get a list of subscribers: ${errorMessage}`,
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
          description: "Get an incident subscriber",
          properties: {
            id: {
              type: "string",
              description: "Subscriber Identifier",
            },
            skip_confirmation_notification: {
              type: "boolean",
              description:
                "If this is true, do not notify the user with changes to their subscription.",
            },
            mode: {
              type: "string",
              description: "The communication mode of the subscriber.",
            },
            email: {
              type: "string",
              description:
                "The email address to use to contact the subscriber. Used for Email and Webhook subscribers.",
            },
            endpoint: {
              type: "string",
              description:
                "The URL where a webhook subscriber elects to receive updates.",
            },
            phone_number: {
              type: "string",
              description: "The phone number used to contact an SMS subscriber",
            },
            phone_country: {
              type: "string",
              description:
                "The two-character country code representing the country of which the phone_number is a part.",
            },
            display_phone_number: {
              type: "string",
              description:
                "A formatted version of the phone_number and phone_country pair, nicely formatted for display.",
            },
            obfuscated_channel_name: {
              type: "string",
              description: "Obfuscated slack channel name",
            },
            workspace_name: {
              type: "string",
              description: "The workspace name of the slack subscriber.",
            },
            quarantined_at: {
              type: "string",
              description:
                "The timestamp when the subscriber was quarantined due to an issue reaching them.",
            },
            purge_at: {
              type: "string",
              description:
                "The timestamp when a quarantined subscriber will be purged (unsubscribed).",
            },
            components: {
              type: "string",
              description:
                "The components for which the subscriber has elected to receive updates.",
            },
            page_access_user_id: {
              type: "string",
              description:
                "The Page Access user this subscriber belongs to (only for audience-specific pages).",
            },
            created_at: {
              type: "string",
            },
          },
        },
      },
    },
  },
};
