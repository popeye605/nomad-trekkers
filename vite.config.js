import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
	plugins: [react()],
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (!id.includes('node_modules')) return undefined
					if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
					if (id.includes('gsap')) return 'gsap'
					if (id.includes('lucide-react')) return 'icons'
					if (id.includes('react-dom') || id.includes('/react/')) return 'react'
					return 'vendor'
				},
			},
		},
	},
})