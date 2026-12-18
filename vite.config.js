import { defineConfig, transformWithEsbuild } from 'vite';

// Aquí le indicamos a Vite que en App.js e index.js también vamos a escribir JSX.
export default defineConfig({
  plugins: [{
    name: 'jsx-en-js',
    enforce: 'pre',
    async transform(code, id) {
      if (/\/src\/.*\.js$/.test(id)) {
        return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'automatic' });
      }
    },
  }],
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
});
