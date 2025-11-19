import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const resendConfirmationToAnIncidentSubscriber: AppBlock = {
  name: "Resend confirmation to an incident subscriber",
  description: "Resend confirmation to an incident subscriber",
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
        subscriber_id: {
          name: "Subscriber ID",
          description: "Subscriber Identifier",
          type: "string",
          required: true,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}/incidents/${config.incident_id}/subscribers/${config.subscriber_id}/resend_confirmation`;

        try {
          const result = await client.post(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(
            `Failed to resend confirmation to an incident subscriber: ${errorMessage}`,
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
        properties: {
          success: {
            type: "boolean",
            description: "Whether the operation was successful",
          },
        },
      },
    },
  },
};
