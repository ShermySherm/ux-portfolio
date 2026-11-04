import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built site work at username.github.io or username.github.io/repo-name
export default defineConfig({ plugins: [react()], base: './' })
