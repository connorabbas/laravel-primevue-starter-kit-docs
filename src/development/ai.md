# Development with AI

The starter kit ships with [Laravel Boost](https://laravel.com/docs/13.x/boost) and version-controlled project rules in `.ai/rules/`. Configure your own coding agent locally. Boost provides version-specific Laravel documentation and app inspection tools, while the optional [PrimeVue MCP server](https://v4.primevue.org/mcp/) provides component APIs, examples, design tokens, and Pass Through options for PrimeVue v4.

## Laravel Boost

Install Composer dependencies, including dev dependencies, then run `php artisan boost:install` and select your agent and the features you want. Run `dc php artisan boost:install` from the host if PHP runs in your Dev Container. The installer can generate local guidelines, skills, and MCP configuration. Keep these agent-specific files local; the shared rules are already in the repository.

## OpenCode v2

Open the starter kit root in [OpenCode v2](https://opencode.ai/docs/). Use the local configuration below to register both servers under `mcp.servers`, then open `/mcps` in the project session to check their connection status. From the terminal, you can query that checkout explicitly:

```bash
opencode api mcp.list --param "location[directory]=$PWD"
```

- `laravel-boost` runs `php artisan boost:mcp`. Install PHP dependencies with `composer install`, including dev dependencies.
- `primevue` launches `@primevue/mcp@4.5.5` with `npx`. It uses Node.js 22 in the dev container and does not add packages to the app’s `package.json`. Keep the MCP server on the same major version as the app’s PrimeVue dependency. The configuration pins `@modelcontextprotocol/sdk` to `1.27.1` because newer SDK releases can prevent this v4 server from starting.

### Local configuration

Create `.opencode/opencode.jsonc` in the project. The example uses the `dc` script for OpenCode running on the host with PHP and Node in the [Dev Container](/development/docker). Start the container first, and adjust the `dc` path if needed. If OpenCode and both runtimes run in the same environment, remove the `"{env:HOME}/.local/bin/dc"` argument from each command. The starter kit ignores this local file.

```jsonc
{
    "$schema": "https://opencode.ai/config.json",
    "mcp": {
        "servers": {
            "laravel-boost": {
                "type": "local",
                "command": ["{env:HOME}/.local/bin/dc", "php", "artisan", "boost:mcp"],
                "protocol": "legacy"
            },
            "primevue": {
                "type": "local",
                "command": [
                    "{env:HOME}/.local/bin/dc",
                    "npx",
                    "--yes",
                    "--package=@primevue/mcp@4.5.5",
                    "--package=@modelcontextprotocol/sdk@1.27.1",
                    "--",
                    "primevue-mcp"
                ],
                "protocol": "legacy"
            }
        }
    }
}
```

### Claude Code

Select Claude Code when installing Boost to generate its local MCP configuration. If Claude Code runs where Node is available, add the optional PrimeVue server from the project directory:

```bash
claude mcp add primevue -- npx --yes --package=@primevue/mcp@4.5.5 --package=@modelcontextprotocol/sdk@1.27.1 -- primevue-mcp
```

Use `/mcp` in Claude Code to check the connection.

## Project rules and skills

The rules are already recorded under `.ai/rules/`. The index at `.ai/rules/index.md` maps each rule file to the paths it covers. Rules cover typed Laravel Data objects, shared Inertia props and flash, PrimeVue theming and components, menu wrappers, pagination, and icon usage. For a new convention, ask your agent to record it with a file glob, a short title, and the rule. Boost’s `record-rule` tool updates the scoped Markdown and index.

Your local `boost.json` records the selected agents and skills. After updating the Boost package, refresh its generated guidelines and skills from the project root:

```bash
php artisan boost:update --no-interaction
```

Prefix the command with `dc` when running from the host with a Dev Container. Put app-specific conventions in `.ai/rules/` so they stay separate from the generated guidelines.
