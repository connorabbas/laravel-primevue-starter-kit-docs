# Laravel PHP + PrimeVue Starter Kit Docs
Documentation for the Laravel PHP + PrimeVue Starter Kit, built using VitePress.

[📚 **Documentation**](https://connorabbas.github.io/laravel-primevue-starter-kit-docs/)

## Develop in the Dev Container

1. Make sure Traefik is running on the `traefik_proxy` Docker network.
2. In VS Code, run **Dev Containers: Rebuild and Reopen in Container**. The creation hook installs the npm dependencies.
3. From a VS Code terminal inside the container, start the preview server:

   ```bash
   npm run docs:dev
   ```

4. Open `http://laravel-primevue-docs.localhost/laravel-primevue-starter-kit-docs/`. Traefik serves the site and hot reload on the same hostname.

Copy `.env.example` to `.env` only if you need overrides. On Linux or WSL, check your user and group IDs and set `USER_ID` and `GROUP_ID` if they differ from `1000`:

```bash
id -u
id -g
```

Set `VITE_USE_POLLING=true` if file changes aren't detected.

## Develop without Docker

With Node.js 22, run these commands from the docs checkout:

```bash
npm ci
npm run docs:dev
```
