import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 80, // Assuming you still want it on port 80
    host: 'localhost', // Change this to 'localhost' or '127.0.0.1'
  
  },
});