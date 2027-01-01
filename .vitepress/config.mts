import 'dotenv/config';
import { defineConfig } from 'vitepress';

const devPort = Number(process.env.VITE_APP_PORT || 5173);
const devServerUrl = process.env.VITE_DEV_SERVER_URL ? new URL(process.env.VITE_DEV_SERVER_URL) : undefined;

// https://vitepress.dev/reference/site-config
export default defineConfig({
    base: '/laravel-primevue-starter-kit-docs/',
    srcDir: './src',
    vite: {
        server: {
            port: devPort,
            strictPort: true,
            host: devServerUrl ? '0.0.0.0' : 'localhost',
            origin: devServerUrl?.origin,
            allowedHosts: devServerUrl ? [devServerUrl.hostname] : undefined,
            watch: {
                usePolling: process.env.VITE_USE_POLLING === 'true',
            },
        },
    },
    title: 'Laravel PHP + PrimeVue Starter Kit',
    description: 'Documentation for the Laravel PHP + PrimeVue Starter Kit',
    appearance: 'force-dark',
    markdown: {
        // https://shiki.style/themes#bundled-themes
        theme: 'tokyo-night',
    },
    themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        nav: [
            { text: 'Laravel PHP Docs', link: 'https://laravel.com/php/docs/master' },
            { text: 'PrimeVue Docs (v4)', link: 'https://v4.primevue.org/' },
        ],

        sidebar: [
            {
                text: 'Get Started',
                items: [
                    { text: 'Introduction', link: '/get-started/introduction' },
                    { text: 'Installation Guide', link: '/get-started/installation-guide' },
                ],
            },
            {
                text: 'Development',
                items: [
                    { text: 'Docker', link: '/development/docker' },
                    { text: 'AI', link: '/development/ai' },
                ],
            },
            {
                text: 'Features',
                items: [
                    { text: 'Server-Side Rendering', link: '/features/ssr' },
                    { text: 'Theming', link: '/features/theming' },
                    { text: 'Layouts', link: '/features/layouts' },
                    { text: 'Messaging', link: '/features/messaging' },
                    {
                        text: 'Composables',
                        items: [
                            { text: 'usePaginatedData', link: '/features/composables/usePaginatedData' },
                            { text: 'usePaginatedDataTable', link: '/features/composables/usePaginatedDataTable' },
                        ],
                    },
                ],
            },
        ],

        socialLinks: [
            { icon: 'github', link: 'https://github.com/connorabbas/laravel-primevue-starter-kit' },
            { icon: 'linkedin', link: 'https://www.linkedin.com/in/connorabbas/' },
        ],
    },
});
