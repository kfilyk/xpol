/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative paths, so the build works from any folder of a web server.
export default defineConfig({ base: './', plugins: [react()], test: { environment: 'jsdom', globals: true } });
