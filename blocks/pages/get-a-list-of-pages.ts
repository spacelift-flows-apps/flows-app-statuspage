import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const getAListOfPages: AppBlock = {
  name: "Get a list of pages",
  description: "Get a list of pages",
  category: "Pages",

  inputs: {
    default: {
      config: {},
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        // Build the API path
        let path = `/pages`;

        try {
          const result = await client.get(path);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to get a list of pages: ${errorMessage}`);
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
          description: "Get a page",
          properties: {
            id: {
              type: "string",
              description: "Page identifier",
            },
            created_at: {
              type: "string",
              description: "Timestamp the record was created",
            },
            updated_at: {
              type: "string",
              description: "Timestamp the record was last updated",
            },
            name: {
              type: "string",
              description: "Name of your page to be displayed",
            },
            page_description: {
              type: "string",
            },
            headline: {
              type: "string",
            },
            branding: {
              type: "string",
              description: "The main template your statuspage will use",
            },
            subdomain: {
              type: "string",
              description: "Subdomain at which to access your status page",
            },
            domain: {
              type: "string",
              description: "CNAME alias for your status page",
            },
            url: {
              type: "string",
              description:
                "Website of your page.  Clicking on your statuspage image will link here.",
            },
            support_url: {
              type: "string",
            },
            hidden_from_search: {
              type: "boolean",
              description: "Should your page hide itself from search engines",
            },
            allow_page_subscribers: {
              type: "boolean",
              description:
                "Can your users subscribe to all notifications on the page",
            },
            allow_incident_subscribers: {
              type: "boolean",
              description:
                "Can your users subscribe to notifications for a single incident",
            },
            allow_email_subscribers: {
              type: "boolean",
              description:
                "Can your users choose to receive notifications via email",
            },
            allow_sms_subscribers: {
              type: "boolean",
              description:
                "Can your users choose to receive notifications via SMS",
            },
            allow_rss_atom_feeds: {
              type: "boolean",
              description:
                "Can your users choose to access incident feeds via RSS/Atom (not functional on Audience-Specific pages)",
            },
            allow_webhook_subscribers: {
              type: "boolean",
              description:
                "Can your users choose to receive notifications via Webhooks",
            },
            notifications_from_email: {
              type: "string",
              description:
                "Allows you to customize the email address your page notifications come from",
            },
            notifications_email_footer: {
              type: "string",
              description:
                "Allows you to customize the footer appearing on your notification emails.  Accepts Markdown for formatting",
            },
            activity_score: {
              type: "number",
            },
            twitter_username: {
              type: "string",
            },
            viewers_must_be_team_members: {
              type: "boolean",
            },
            ip_restrictions: {
              type: "string",
            },
            city: {
              type: "string",
            },
            state: {
              type: "string",
            },
            country: {
              type: "string",
            },
            time_zone: {
              type: "string",
              description: "Timezone configured for your page",
            },
            css_body_background_color: {
              type: "string",
              description: "CSS Color",
            },
            css_font_color: {
              type: "string",
              description: "CSS Color",
            },
            css_light_font_color: {
              type: "string",
              description: "CSS Color",
            },
            css_greens: {
              type: "string",
              description: "CSS Color",
            },
            css_yellows: {
              type: "string",
              description: "CSS Color",
            },
            css_oranges: {
              type: "string",
              description: "CSS Color",
            },
            css_blues: {
              type: "string",
              description: "CSS Color",
            },
            css_reds: {
              type: "string",
              description: "CSS Color",
            },
            css_border_color: {
              type: "string",
              description: "CSS Color",
            },
            css_graph_color: {
              type: "string",
              description: "CSS Color",
            },
            css_link_color: {
              type: "string",
              description: "CSS Color",
            },
            css_no_data: {
              type: "string",
              description: "CSS Color",
            },
            favicon_logo: {
              type: "string",
            },
            transactional_logo: {
              type: "string",
            },
            hero_cover: {
              type: "string",
            },
            email_logo: {
              type: "string",
            },
            twitter_logo: {
              type: "string",
            },
          },
        },
      },
    },
  },
};
