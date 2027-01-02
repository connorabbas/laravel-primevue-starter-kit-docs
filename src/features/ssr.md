# Server-Side Rendering

## Setup

Server-side rendering is configured and ready for use out of the box. Simply build the client & server side bundles with the following script:

```bash
npm run build:ssr
```

Then start the Node-based Inertia SSR server:

```bash
php artisan inertia:start-ssr
```

With the server running, you should be able to access your app within the browser with server-side rendering enabled. You can reference [Inertia's SSR Documentation](https://inertiajs.com/docs/v3/advanced/server-side-rendering) for further information.

For local development, the following command builds both bundles and starts the Laravel PHP development server, the queue worker, log tailing, and the SSR server together:

```bash
composer dev:ssr
```

## Client-Side Rendering Only

Set `INERTIA_SSR_ENABLED=false` in `.env`. If Laravel PHP is using cached configuration, clear it:

```bash
php artisan config:clear
```

Build the client bundle:

```bash
npm run build
```

The same client entry point mounts a Vue app when there is no server-rendered markup and hydrates it when SSR is enabled.
