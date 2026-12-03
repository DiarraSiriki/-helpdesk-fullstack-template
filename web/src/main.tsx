import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'sonner';
import { queryClient } from '@/providers/queryClient';
import { router } from '@/router';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
	throw new Error('Élément racine #root introuvable.');
}

createRoot(rootElement).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
			<Toaster richColors position="top-right" />
		</QueryClientProvider>
	</StrictMode>,
);
