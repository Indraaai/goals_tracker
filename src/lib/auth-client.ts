import { createAuthClient } from 'better-auth/svelte';

export const authClient = createAuthClient({
	// Otomatis menyesuaikan dengan URL tempat aplikasi berjalan (localhost:5173)
	baseURL: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173'
});

export async function signInWithGoogle(callbackURL = '/dashboard') {
	await authClient.signIn.social({
		provider: 'google',
		callbackURL
	});
}
