import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [
    {
      name: 'afterform-dev-entry',
      apply: 'serve',
      transformIndexHtml(html) {
        return html.replace('<link rel="stylesheet" href="generated/services.css">', '').replace('src="generated/services.js"', 'src="/src/main.tsx"');
      },
    },
    tailwindcss(),
  ],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  build: {
    outDir: 'generated',
    lib: { entry: 'src/main.tsx', formats: ['es'], fileName: () => 'services.js', cssFileName: 'services' },
    minify: true,
    rollupOptions: { onwarn(warning, warn) { if (warning.code !== 'MODULE_LEVEL_DIRECTIVE') warn(warning); } },
  },
});
