import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfIncidentSubscribers: AppBlock = {
  name: "Get a list of incident subscribers",
  description: "Get a list of incident subscribers",
  category: "Incident Subscribers",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        incident_id: {
          name: "Incident ID",
          description: "Incident Identifier",
          type: "string",
          required: true,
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
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}/subscribers`;

        // Add query parameters
        const queryParams = new URLSearchParams();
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
            `Failed to get a list of incident subscribers: ${errorMessage}`,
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
