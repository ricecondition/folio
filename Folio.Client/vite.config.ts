import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5251', // Your backend server
          changeOrigin: true, // Needed for virtual hosted sites
          secure: false, // If your backend is not using HTTPS
        }
      }
    }
});
