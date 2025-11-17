# Widget Frontend Template

A minimal SvelteKit frontend template for embedded widgets accessed via URL-based authentication.

## Features

- **Widget Routing**: Dynamic routes per widget type
- **Token Auth**: Authentication via URL query parameters
- **Responsive Design**: Mobile-first with Tailwind CSS
- **Type-Safe**: TypeScript throughout

## Tech Stack

- **Framework**: SvelteKit 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build**: Vite

## Setup

### Installation

```bash
npm install
```

### Configuration

Create `.env`:

```
VITE_API_BASE_URL=http://localhost:8787
```

### Development

```bash
npm run dev
```

### Building

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Widget URL Pattern

All widgets follow this URL pattern:

```
/widgets/[type]/[id]?token=<token>
```

**Example:**
```
/widgets/dashboard/12345?token=my-secret-token
```

## Creating New Widgets

### 1. Create Route

Create `src/routes/widgets/[type]/[id]/+page.svelte`:

```svelte
<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { api } from '$lib/api';

  let data = $state(null);
  let loading = $state(true);
  let error = $state(null);

  const token = $derived($page.url.searchParams.get('token'));
  const itemId = $derived($page.params.id);
  const widgetType = $derived($page.params.type);

  onMount(async () => {
    if (!token) {
      error = 'Missing authentication token';
      loading = false;
      return;
    }

    try {
      const response = await api.get(
        `/api/widgets/${widgetType}/${itemId}`,
        token
      );

      if (!response.ok) {
        throw new Error('Failed to fetch widget data');
      }

      data = await response.json();
    } catch (e) {
      error = e.message;
    } finally {
      loading = false;
    }
  });
</script>

{#if loading}
  <div class="p-4">Loading...</div>
{:else if error}
  <div class="p-4 text-red-600">Error: {error}</div>
{:else}
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">{widgetType}</h1>
    <!-- Your widget UI here -->
    <pre>{JSON.stringify(data, null, 2)}</pre>
  </div>
{/if}
```

### 2. Style Your Widget

Use Tailwind CSS classes for styling. The template includes Tailwind CSS v4 configured and ready to use.

## API Client Usage

The template includes a simple API client in `src/lib/api.ts`:

```typescript
import { api } from '$lib/api';

// GET request with token
const response = await api.get('/api/widgets/example/123', token);

// POST request with token
const response = await api.post('/api/widgets/example/123', data, token);

// PUT request with token
const response = await api.put('/api/widgets/example/123', data, token);

// DELETE request with token
const response = await api.delete('/api/widgets/example/123', token);
```

## Deployment

This project uses `@sveltejs/adapter-auto` which detects your deployment environment.

For specific platforms, install the appropriate adapter:
- **Cloudflare Pages**: `@sveltejs/adapter-cloudflare` (included)
- **Vercel**: `@sveltejs/adapter-vercel`
- **Node**: `@sveltejs/adapter-node`

Update `svelte.config.js` with your chosen adapter.

## Project Structure

```
src/
├── routes/
│   ├── widgets/
│   │   └── [type]/
│   │       └── [id]/
│   │           └── +page.svelte    # Dynamic widget route
│   ├── +layout.svelte              # Root layout
│   └── +page.svelte                # Home page
└── lib/
    ├── api.ts                      # API client
    └── components/                 # Shared components
```

## Customization

This template provides:
- Basic widget routing structure
- Token-based authentication
- API client with token support
- Tailwind CSS for styling

You'll need to add:
- Widget-specific UI components
- Business logic for your widgets
- Additional routes as needed

## License

MIT
