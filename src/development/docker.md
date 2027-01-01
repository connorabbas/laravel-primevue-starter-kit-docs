# Development with Docker

The starter kit builds its development container on [Server Side Up's PHP Docker images](https://serversideup.net/open-source/docker-php/), using `serversideup/php:8.5-fpm-nginx-bookworm` by default. We chose these images for their ease of use, security-focused defaults, and Docker and PHP best practices. They bundle PHP-FPM with Nginx, support running as a non-root user, and simplify PHP extension installation and file permission management.

The container also provides Composer and Node.js 22. Laravel uses SQLite by default, and Traefik routes browser requests to both Laravel and Vite. You can run the entire setup without installing PHP, Composer, or Node.js on the host.

## Prerequisites

- [Docker with Compose](https://docs.docker.com/compose/install/) and Git. On Windows, use [WSL 2](https://docs.docker.com/desktop/features/wsl/).
- A running Traefik instance attached to the `traefik_proxy` Docker network. You can use this [example Traefik Compose configuration](https://github.com/connorabbas/traefik-docker-compose/blob/master/docker-compose.dev.yml).
- For the Dev Container workflow, install [VS Code and the Dev Containers extension](https://code.visualstudio.com/docs/devcontainers/tutorial).

## Configure the project

1. Clone the project using [Manual (Git)](/get-started/installation-guide#manual-git), then open the project directory.
2. If `.env` doesn't exist yet, run `cp .env.example .env`. The default Docker settings are:

    ```dotenv
    APP_DOMAIN=laravel-primevue.localhost
    APP_URL="http://${APP_DOMAIN}"
    COMPOSE_PROJECT_NAME=laravel-primevue
    DB_CONNECTION=sqlite
    USER_ID=1000
    GROUP_ID=1000
    ```

3. On Linux or WSL, set `USER_ID` and `GROUP_ID` to the values from `id -u` and `id -g` if they differ from `1000`. For another checkout, give it its own `APP_DOMAIN` and `COMPOSE_PROJECT_NAME`.

## Start with VS Code Dev Containers

1. Run **Dev Containers: Reopen in Container** from the VS Code command palette. If you already have a container for this checkout, use **Dev Containers: Rebuild and Reopen in Container**. The creation hook installs Composer and npm dependencies.
2. In the container terminal, run the following. Run `php artisan key:generate` only if `APP_KEY` is empty.

    ```bash
    php artisan key:generate
    touch database/database.sqlite
    php artisan migrate
    npm run dev
    ```

3. Open [http://laravel-primevue.localhost](http://laravel-primevue.localhost). Keep Vite running for asset refresh and hot module replacement. The browser connects to Vite at `http://vite.laravel-primevue.localhost` through Traefik.

If you have the `dc` script installed on the host, run these same commands from the checkout by prefixing each with `dc` (for example, `dc npm run dev`). The script finds the running VS Code Dev Container and uses `/var/www/html` as its workspace. To set this path explicitly, put `DC_CONTAINER_ROOT=/var/www/html` in `.devcontainer/dc.env`.

## Start with Docker Compose

To use Compose directly, start the container and open a shell:

```bash
docker compose -f docker-compose.dev.yml up --build -d
docker compose -f docker-compose.dev.yml exec laravel bash
```

In that shell, run `composer install --no-interaction` and `npm ci`, then run the database and Vite commands from step 2 above.

## Local overrides

- `VITE_APP_PORT` changes Vite's internal port (default `5173`). The browser still connects to the Traefik hostname without a port.
- `VITE_USE_POLLING=true` enables polling if file changes on the bind mount aren't detected.
- `TRUSTED_PROXIES` accepts a comma-separated list of proxy addresses or CIDR ranges when Laravel needs to honor forwarded host, port, protocol, or client IP headers.
- `XDEBUG_MODE=debug` enables Xdebug after the container is recreated.

If you're upgrading from the previous PostgreSQL-based Docker setup, remove the old `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` settings when switching to the default SQLite file. The old PostgreSQL data is stored separately and won't be imported automatically.
