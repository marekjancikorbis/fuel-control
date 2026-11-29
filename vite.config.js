import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { fileURLToPath } from 'node:url';

// MOCKUP=1 swaps Firestore for in-memory demo data (design preview, never touches real data)
const mockup = process.env.MOCKUP === '1';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
    ],
    resolve: {
        alias: mockup ? [{ find: './db.js', replacement: fileURLToPath(new URL('./resources/js/mockup-db.js', import.meta.url)) }] : [],
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
