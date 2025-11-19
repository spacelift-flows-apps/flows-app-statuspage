# Statuspage Flows App

A Flows app for managing Statuspage.io status pages, incidents, components, and subscribers.

## Overview

This app provides integration with the Statuspage API, allowing you to automate incident management, component status updates, subscriber management, and more. Built following the Atlassian service integration pattern for consistency with other Atlassian products like Jira.

**Key Features:**

- **Auto-generated blocks** from OpenAPI specification for complete API coverage
- **User-friendly inputs** with inlined properties and proper descriptions
- **Strongly-typed outputs** with full schema resolution
- **Semantic naming** for easy discoverability (e.g., `createAnIncident`, `updateASubscriber`)

## Features

- **Incident Management**: Create, update, and manage incidents
- **Component Management**: Manage component statuses and groups
- **Subscriber Management**: Handle subscriber lists and notifications
- **Page Management**: Configure and manage status pages
- **Metrics**: Submit and manage custom metrics
- **Templates**: Use templates for common incidents

## Installation

1. **Get your API Key**:
   - Go to https://manage.statuspage.io/
   - Navigate to the 'API Info' section
   - Generate or copy your API key

2. **Install the App**:
   - Add the Statuspage app to your Flows workspace
   - Enter your API key
   - The app will validate your credentials and be ready to use

## Available Blocks

### Incidents (11 blocks)

- Create, update, and delete incidents
- Manage incident updates and subscribers
- Handle scheduled maintenance
- Manage postmortems

### Components (11 blocks)

- Create and update components
- Manage component status
- Handle component groups
- Update component uptime

### Subscribers (12 blocks)

- Add and remove subscribers
- Manage subscriber preferences
- Resubscribe quarantined subscribers
- Export subscriber lists

### Pages (4 blocks)

- Get and update page information
- Manage page access users and groups
- Configure page settings

### Metrics (10 blocks)

- Submit metric data points
- Create and manage metrics
- Configure metric providers
- Manage metric data

### Templates (2 blocks)

- Create and manage templates for incidents and maintenance

### Users (4 blocks)

- Manage user permissions
- Configure user access

## Development

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
npm install
```

### Available Scripts

```bash
npm run typecheck    # Type checking
npm run format       # Code formatting
npm run bundle       # Create deployment bundle
npm run generate     # Regenerate blocks from OpenAPI schema
```

### Regenerating Blocks

This app uses code generation to create blocks from the Statuspage OpenAPI specification. To regenerate blocks:

```bash
npx tsx scripts/generateBlocks.ts
```

The generator:

- Parses the OpenAPI schema in `scripts/schema.json`
- Resolves all `$ref` references and schema types
- Inlines request body properties as individual config fields for better UX
- Creates strongly-typed blocks with complete input/output schemas
- Uses semantic naming (e.g., `createAnIncident` instead of `postPagesPageIdIncidents`)
- Handles proper capitalization of acronyms (ID, IDs, URL, CSS, API, etc.)
- Organizes blocks by category
- Generates the blocks index file

## Architecture

### Structure

```text
flows-app-statuspage/
├── blocks/                   # Generated block implementations
│   ├── incidents/           # Incident-related blocks
│   ├── components/          # Component-related blocks
│   ├── subscribers/         # Subscriber-related blocks
│   ├── pages/               # Page management blocks
│   ├── metrics/             # Metrics blocks
│   ├── templates/           # Template blocks
│   ├── users/               # User management blocks
│   └── index.ts             # Block registry
├── utils/                   # Utilities
│   └── statuspageClient.ts  # API client
├── scripts/                 # Code generation
│   ├── schema.json          # OpenAPI specification
│   └── generateBlocks.ts    # Block generator
├── main.ts                  # App definition
└── package.json             # Dependencies
```

### Statuspage Client

The app uses a dedicated client (`utils/statuspageClient.ts`) for API communication:

```typescript
const client = createStatuspageClient({ apiKey });
const result = await client.get("/pages");
await client.post("/pages/{page_id}/incidents", data);
await client.patch("/pages/{page_id}/incidents/{id}", updates);
```

### Block Pattern

All blocks follow a consistent pattern with inlined properties:

```typescript
export const createAnIncident: AppBlock = {
  name: "Create an incident",
  description: "Create an incident",
  category: "Incidents",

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
          description: "Incident Name. There is a maximum limit of 255 characters.",
          type: "string",
          required: true,
        },
        status: {
          name: "Status",
          description: "The incident status...",
          type: "string",
          required: false,
        },
        // ... more inlined properties
      },
      onEvent: async (input) => {
        const { apiKey } = input.app.config;
        const client = createStatuspageClient({ apiKey });

        const config = input.event.inputConfig;
        const path = `/pages/${config.page_id}/incidents`;

        // Build wrapped request body
        const incident = {
          name: config.name,
          status: config.status,
          // ... build from inlined config fields
        };
        const body = { incident };

        const result = await client.post(path, body);
        await events.emit(result);
      },
    },
  },

  outputs: {
    default: {
      name: "Result",
      description: "The response from the Statuspage API",
      type: {
        type: "object",
        description: "Get an incident",
        properties: {
          id: { type: "string", description: "Incident Identifier" },
          name: { type: "string", description: "Incident Name..." },
          status: {
            type: "string",
            enum: ["investigating", "identified", "monitoring", "resolved", ...]
          },
          // ... full response schema
        },
      },
    },
  },
};
```

**Key aspects:**

- Request body properties are inlined as individual config fields
- The generator automatically wraps them back into the API's expected structure
- All schemas are fully resolved with no `$ref` references
- Output types include complete property definitions with enums and descriptions

## API Reference

This app wraps the [Statuspage API v1](https://developer.statuspage.io/). All blocks correspond to API endpoints documented in the OpenAPI specification.

### Authentication

The app uses OAuth token authentication:

```
Authorization: OAuth {api_key}
```

### Rate Limiting

The Statuspage API is limited to 1 request/second per API token (60 second rolling window). Error codes 420 or 429 indicate rate limit exceeded.

## CI/CD

The app includes a CI/CD pipeline for automated testing and releases:

- Type checking on all commits
- Format validation
- Automated releases on semver tags (v1.0.0)
- Version registry management

## Contributing

### Adding New Operations

When Statuspage API adds new endpoints:

1. Update `scripts/schema.json` with the latest OpenAPI specification
2. Run `npx tsx scripts/generateBlocks.ts` to regenerate blocks
3. Test the new blocks
4. Submit a PR

### Customizing Blocks

While blocks are generated, you can customize individual blocks by editing them directly. Note that regenerating will overwrite manual changes.

## Troubleshooting

### Authentication Errors

- Verify your API key is correct
- Check that the key has appropriate permissions
- Ensure the key hasn't expired

### Rate Limiting

If you receive 420/429 errors:

- Reduce request frequency
- Implement retry logic with exponential backoff
- Contact Statuspage support for limit increases

### Common Issues

**"Could not authenticate" error**

- Double-check your API key
- Verify you're using the correct account

**Missing blocks**

- Ensure all blocks are properly exported in `blocks/index.ts`
- Run `npm run typecheck` to verify imports

## Resources

- [Statuspage API Documentation](https://developer.statuspage.io/)
- [Statuspage Support](https://support.atlassian.com/contact)
- [OpenAPI Specification](./scripts/schema.json)

## License

See repository license.
