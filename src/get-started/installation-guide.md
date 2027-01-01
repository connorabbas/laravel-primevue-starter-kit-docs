# Installation Guide

## Development Environment

The starter kit requires PHP 8.5, Composer, and Node.js 22 (22.12 or newer). The development container provides these tools.

### Basic

The easiest way to get started developing locally is to use either [Laravel Herd](https://herd.laravel.com/windows), or [Laragon](https://laragon.org/). Reference [Laravel's installation docs](https://laravel.com/docs/master/installation#creating-a-laravel-project) to learn more. It's recommended to use the [Laravel Installer](#laravel-installer) installation option for this type of environment.

### Docker

The starter kit's development container uses [Server Side Up's PHP Docker images](https://serversideup.net/open-source/docker-php/) for a ready-to-use PHP-FPM and Nginx setup with security-focused defaults, including non-root operation.

Use [Manual (Git)](#manual-git) to clone the starter kit, then follow the [Docker development guide](/development/docker) for setup and dependency installation inside the container.

## Laravel Installer

Setup a new project using the [Laravel installer](https://laravel.com/docs/master/installation#installing-php):

```bash
laravel new your-project-name --using=connora/laravel-primevue-starter-kit
```

## Composer

If you don't want to use the Laravel installer, you can use Composer directly:

```bash
composer create-project connora/laravel-primevue-starter-kit your-project-name
```

The Composer scripts should handle all the PHP/Laravel related setup, all you'll need to do is install the npm dependencies:
```bash
npm install
```

## Manual (Git)

Clone directly from source repository:
::: code-group

```bash [HTTPS]
git clone https://github.com/connorabbas/laravel-php-primevue-starter-kit.git your-project-name
```

```bash [SSH]
git clone git@github.com:connorabbas/laravel-php-primevue-starter-kit.git your-project-name
```

:::

Alternatively:

-   Create a new repository using the [public template](https://github.com/new?template_name=laravel-php-primevue-starter-kit&template_owner=connorabbas) (then clone)
-   Create a [new fork](https://github.com/connorabbas/laravel-php-primevue-starter-kit/fork) (then clone)
-   Download the ZIP

### Setup

For a Dev Container or Docker Compose, continue with the [Docker development guide](/development/docker). Use the steps below when running PHP, Composer, and Node.js directly on your machine.

1. **Navigate to the project directory**:

    ```bash
    cd your-project-name
    ```

2. **Copy the `.env.example` file to create a `.env` file**:

    ::: code-group

    ```bash [Unix/Mac]
        cp .env.example .env
    ```

    ```bash [Windows]
        copy .env.example .env
    ```

    :::

3. **Install Composer dependencies**:

    ```bash
    composer install
    ```

4. **Generate an application key**:

    ```bash
    php artisan key:generate
    ```

5. **Migrate database tables**

    ```bash
    php artisan migrate
    ```

6. **Install npm dependencies**:

    ```bash
    npm install
    ```

## Development checks

Run `npm run dev` for the Vite Plus dev server. Use `npm run format:check`, `npm run lint`, and `npm run typecheck` to run the frontend checks used in CI. `npm run format` and `npm run lint:fix` apply formatting and lint fixes.

Run `php artisan test` for the PHPUnit suite. Tests use an in-memory SQLite database. After changing a named route or a PHP Data type, run `php artisan typescript:transform` to regenerate the frontend contracts.

When upgrading an existing app, check files stored on Laravel's `local` disk: it now defaults to `storage/app/private`. Move any existing private files that your application still needs to the new disk root. For SMTP, use `MAIL_SCHEME` in place of the old `MAIL_ENCRYPTION` setting.
