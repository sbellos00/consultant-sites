# Notion Integration

This module provides integration with Notion's API to fetch consultant data for the consultant template system.

## Overview

The integration uses **Notion SDK v5** with **API version 2025-09-03**, which introduced significant changes to how databases work. The key change is the introduction of "data sources" - databases can now contain multiple data sources, each with their own schema.

## Setup

### Environment Variables

Add these to your `.env.local`:

```env
NOTION_API_KEY=your_notion_integration_token
NOTION_DATABASE_ID=your_database_id
```

### Notion Database Schema

Your Notion database must have the following properties:

| Property | Type | Description |
|----------|------|-------------|
| `Name` | Title | Consultant's full name |
| `Slug` | Rich Text | URL-friendly identifier (e.g., `laurie-gagnon`) |
| `Published` | Checkbox | Whether the consultant page is live |
| `Homepage v1` | Rich Text | JSON string containing `ConsultantTemplateData` |

### Integration Permissions

1. Go to [Notion Integrations](https://www.notion.so/my-integrations)
2. Create or select your integration
3. Copy the "Internal Integration Token" → use as `NOTION_API_KEY`
4. In your Notion database, click `...` → `Connections` → Add your integration

## SDK v5 / API 2025-09-03 Architecture

### The Data Source Discovery Pattern

In API version 2025-09-03, the `database_id` and `data_source_id` are **different**:

```
Database (container)
└── Data Source (actual data)
    ├── Page 1
    ├── Page 2
    └── ...
```

**Important**: You cannot use `database_id` directly with `dataSources.query()`. You must:

1. Call `databases.retrieve()` with the `database_id`
2. Extract the `data_source_id` from the response
3. Use the `data_source_id` with `dataSources.query()`

### Example Response from `databases.retrieve()`

```json
{
  "object": "database",
  "id": "2bfe7680-9dce-802f-bd9e-d9fe6c8a5270",
  "title": [{ "plain_text": "Caldera Turbo Database Consultants" }],
  "data_sources": [
    {
      "id": "2bfe7680-9dce-806a-b989-000b733c3596",
      "name": "My Data Source"
    }
  ]
}
```

Note how `id` (database) and `data_sources[0].id` (data source) are different!

## API Reference

### `getConsultantsFromNotion()`

Fetches all published consultants from Notion.

```typescript
import { getConsultantsFromNotion } from '@/lib/notion/client';

const consultants = await getConsultantsFromNotion();
// Returns: NotionConsultant[]
```

### `getConsultantBySlug(slug: string)`

Fetches a single consultant by their URL slug.

```typescript
import { getConsultantBySlug } from '@/lib/notion/client';

const consultant = await getConsultantBySlug('laurie-gagnon');
// Returns: NotionConsultant | null
```

### `NotionConsultant` Interface

```typescript
interface NotionConsultant {
  slug: string;                              // URL-friendly identifier
  name: string;                              // Full name
  homepageV1: ConsultantTemplateData | null; // Parsed JSON template data
  published: boolean;                        // Publication status
}
```

## Caching

The `data_source_id` is cached in memory after the first discovery call to avoid unnecessary API requests. The cache persists for the lifetime of the server process.

## Debugging

Use `debug-notion.js` to test your Notion connection:

```bash
node debug-notion.js
```

This script will:
1. Test authentication
2. Retrieve the database and discover the data source ID
3. Query the data source with the correct ID

## Troubleshooting

### Error: "Could not find database with ID"

This usually means you're passing a `database_id` where a `data_source_id` is required. The SDK v5 requires the two-step discovery pattern described above.

### Error: "NOTION_API_KEY is not set"

Ensure your `.env.local` file exists and contains the `NOTION_API_KEY` variable.

### Error: "No data sources found for database"

The database exists but has no data sources. This shouldn't happen with normal databases - contact Notion support if this occurs.

### Integration not seeing updates

1. Verify the integration is connected to the database
2. Check that pages have `Published` checked
3. Ensure the `Slug` field is filled in

## Migration Notes (from SDK v2)

If upgrading from Notion SDK v2:

| SDK v2 | SDK v5 |
|--------|--------|
| `databases.query({ database_id })` | `dataSources.query({ data_source_id })` |
| Direct database queries | Requires data source discovery first |
| Single ID concept | Separate database_id and data_source_id |

See [Notion's Migration Guide](https://developers.notion.com/docs/upgrading-to-version-2025-09-03) for full details.




