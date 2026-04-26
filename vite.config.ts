import devServer from "@hono/vite-dev-server"
import path from "path"
const __dirname = import.meta.dirname
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { visualizer } from "rollup-plugin-visualizer"

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    ...(mode === 'development' ? [
      devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] }),
    ] : []),
    react(),
    ...(mode === 'production' ? [
      visualizer({ open: false, gzipSize: true, brotliSize: true, filename: 'stats.html' })
    ] : []),
  ],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@contracts": path.resolve(__dirname, "./contracts"),
      "@db": path.resolve(__dirname, "./db"),
      "db": path.resolve(__dirname, "./db"),
    },
  },
  build: {
    // تقسيم الكود لتحسين التحميل
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-ui': ['@radix-ui/react-slot', '@radix-ui/react-tabs', '@radix-ui/react-navigation-menu'],
          'vendor-motion': ['framer-motion'],
          'vendor-chart': ['recharts'],
          'vendor-carousel': ['embla-carousel-react', 'embla-carousel-autoplay', 'embla-carousel-class-names'],
        },
      },
    },
    chunkSizeWarningLimit: 300,
    cssCodeSplit: true,
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      mangle: true,
    },
    // Target modern browsers
    target: 'es2020',
    // Report gzip sizes
    reportCompressedSize: true,
  },
  // Preload critical assets
  experimental: {
    renderBuiltUrl(filename, { hostType }) {
      if (hostType === 'js' || hostType === 'css') {
        return { relative: true }
      }
      return { relative: true }
    },
  },
  envDir: path.resolve(__dirname),
}));
