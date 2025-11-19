import { AppBlock, events } from "@slflows/sdk/v1";
import { createStatuspageClient } from "../../utils/statuspageClient";

export const updateAPagePut: AppBlock = {
  name: "Update a page",
  description: "Update a page",
  category: "Pages",

  inputs: {
    default: {
      config: {
        page_id: {
          name: "Page ID",
          description: "Page identifier",
          type: "string",
          required: true,
        },
        name: {
          name: "Name",
          description: "Name of your page to be displayed",
          type: "string",
          required: false,
        },
        domain: {
          name: "Domain",
          description: "CNAME alias for your status page",
          type: "string",
          required: false,
        },
        subdomain: {
          name: "Subdomain",
          description: "Subdomain at which to access your status page",
          type: "string",
          required: false,
        },
        url: {
          name: "URL",
          description:
            "Website of your page.  Clicking on your statuspage image will link here.",
          type: "string",
          required: false,
        },
        branding: {
          name: "Branding",
          description: "The main template your statuspage will use",
          type: "string",
          required: false,
        },
        css_body_background_color: {
          name: "CSS Body Background Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_font_color: {
          name: "CSS Font Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_light_font_color: {
          name: "CSS Light Font Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_greens: {
          name: "CSS Greens",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_yellows: {
          name: "CSS Yellows",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_oranges: {
          name: "CSS Oranges",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_reds: {
          name: "CSS Reds",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_blues: {
          name: "CSS Blues",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_border_color: {
          name: "CSS Border Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_graph_color: {
          name: "CSS Graph Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_link_color: {
          name: "CSS Link Color",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        css_no_data: {
          name: "CSS No Data",
          description: "CSS Color",
          type: "string",
          required: false,
        },
        hidden_from_search: {
          name: "Hidden From Search",
          description: "Should your page hide itself from search engines",
          type: "boolean",
          required: false,
        },
        viewers_must_be_team_members: {
          name: "Viewers Must Be Team Members",
          description: "The viewers_must_be_team_members",
          type: "boolean",
          required: false,
        },
        allow_page_subscribers: {
          name: "Allow Page Subscribers",
          description:
            "Can your users subscribe to all notifications on the page",
          type: "boolean",
          required: false,
        },
        allow_incident_subscribers: {
          name: "Allow Incident Subscribers",
          description:
            "Can your users subscribe to notifications for a single incident",
          type: "boolean",
          required: false,
        },
        allow_email_subscribers: {
          name: "Allow Email Subscribers",
          description:
            "Can your users choose to receive notifications via email",
          type: "boolean",
          required: false,
        },
        allow_sms_subscribers: {
          name: "Allow SMS Subscribers",
          description: "Can your users choose to receive notifications via SMS",
          type: "boolean",
          required: false,
        },
        allow_rss_atom_feeds: {
          name: "Allow RSS Atom Feeds",
          description:
            "Can your users choose to access incident feeds via RSS/Atom (not functional on Audience-Specific pages)",
          type: "boolean",
          required: false,
        },
        allow_webhook_subscribers: {
          name: "Allow Webhook Subscribers",
          description:
            "Can your users choose to receive notifications via Webhooks",
          type: "boolean",
          required: false,
        },
        notifications_from_email: {
          name: "Notifications From Email",
          description:
            "Allows you to customize the email address your page notifications come from",
          type: "string",
          required: false,
        },
        time_zone: {
          name: "Time Zone",
          description: "Timezone configured for your page",
          type: "string",
          required: false,
        },
        notifications_email_footer: {
          name: "Notifications Email Footer",
          description:
            "Allows you to customize the footer appearing on your notification emails.  Accepts Markdown for formatting",
          type: "string",
          required: false,
        },
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        // Build the API path
        let path = `/pages/${config.page_id}`;

        // Build request body
        const page: any = {};
        if (config.name !== undefined) page.name = config.name;
        if (config.domain !== undefined) page.domain = config.domain;
        if (config.subdomain !== undefined) page.subdomain = config.subdomain;
        if (config.url !== undefined) page.url = config.url;
        if (config.branding !== undefined) page.branding = config.branding;
        if (config.css_body_background_color !== undefined)
          page.css_body_background_color = config.css_body_background_color;
        if (config.css_font_color !== undefined)
          page.css_font_color = config.css_font_color;
        if (config.css_light_font_color !== undefined)
          page.css_light_font_color = config.css_light_font_color;
        if (config.css_greens !== undefined)
          page.css_greens = config.css_greens;
        if (config.css_yellows !== undefined)
          page.css_yellows = config.css_yellows;
        if (config.css_oranges !== undefined)
          page.css_oranges = config.css_oranges;
        if (config.css_reds !== undefined) page.css_reds = config.css_reds;
        if (config.css_blues !== undefined) page.css_blues = config.css_blues;
        if (config.css_border_color !== undefined)
          page.css_border_color = config.css_border_color;
        if (config.css_graph_color !== undefined)
          page.css_graph_color = config.css_graph_color;
        if (config.css_link_color !== undefined)
          page.css_link_color = config.css_link_color;
        if (config.css_no_data !== undefined)
          page.css_no_data = config.css_no_data;
        if (config.hidden_from_search !== undefined)
          page.hidden_from_search = config.hidden_from_search;
        if (config.viewers_must_be_team_members !== undefined)
          page.viewers_must_be_team_members =
            config.viewers_must_be_team_members;
        if (config.allow_page_subscribers !== undefined)
          page.allow_page_subscribers = config.allow_page_subscribers;
        if (config.allow_incident_subscribers !== undefined)
          page.allow_incident_subscribers = config.allow_incident_subscribers;
        if (config.allow_email_subscribers !== undefined)
          page.allow_email_subscribers = config.allow_email_subscribers;
        if (config.allow_sms_subscribers !== undefined)
          page.allow_sms_subscribers = config.allow_sms_subscribers;
        if (config.allow_rss_atom_feeds !== undefined)
          page.allow_rss_atom_feeds = config.allow_rss_atom_feeds;
        if (config.allow_webhook_subscribers !== undefined)
          page.allow_webhook_subscribers = config.allow_webhook_subscribers;
        if (config.notifications_from_email !== undefined)
          page.notifications_from_email = config.notifications_from_email;
        if (config.time_zone !== undefined) page.time_zone = config.time_zone;
        if (config.notifications_email_footer !== undefined)
          page.notifications_email_footer = config.notifications_email_footer;
        const body = { page };

        try {
          const result = await client.put(path, body);
          await events.emit(result || {});
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
          throw new Error(`Failed to update a page: ${errorMessage}`);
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
};
