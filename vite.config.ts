import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    headers: {
      // Configure CSP for development - more permissive to allow all resources
      'Content-Security-Policy': mode === 'development' ? 
        "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: https: wss: ws:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; connect-src 'self' https: wss: ws:; frame-src 'self' https:; img-src 'self' data: https: http: blob:; style-src 'self' 'unsafe-inline' https: data:; font-src 'self' data: https:; worker-src 'self' blob: https:; child-src 'self' blob: https:;" :
        undefined
    }
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
