import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommendedTypeChecked,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: {
			parserOptions: { projectService: true },
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},

	// ===== LAYERED ARCHITECTURE BOUNDARIES =====

	// Domain: murni, tidak boleh import infra / framework / DB
	{
		files: ['src/lib/server/domain/**/*.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							group: [
								'$lib/server/db/*',
								'$lib/server/auth*',
								'$lib/server/application/*',
								'$app/*',
								'$env/*',
								'drizzle-orm*',
								'postgres',
								'better-auth*'
							],
							message: 'Domain layer harus murni. Tidak boleh import infra/framework/DB.'
						}
					]
				}
			]
		}
	},

	// Application: hanya boleh import domain
	{
		files: ['src/lib/server/application/**/*.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							group: [
								'$lib/server/db/*',
								'$lib/server/auth*',
								'$app/*',
								'$env/*',
								'drizzle-orm*',
								'postgres',
								'better-auth*'
							],
							message:
								'Application layer hanya boleh import domain. Akses DB lewat repository interface.'
						}
					]
				}
			]
		}
	},

	// Infrastructure (db): boleh import domain + drizzle, tapi tidak boleh import application/routes
	{
		files: ['src/lib/server/db/**/*.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							group: ['$lib/server/application/*', '$app/*'],
							message: 'Infrastructure tidak boleh import application atau framework route.'
						}
					]
				}
			]
		}
	},

	// Routes: tidak boleh akses db client / schema / drizzle langsung
	{
		files: ['src/routes/**/*.ts'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						{
							group: [
								'$lib/server/db/client*',
								'$lib/server/db/schema*',
								'$lib/server/db/goals.schema*',
								'$lib/server/db/auth.schema*',
								'drizzle-orm*'
							],
							message:
								'Route harus lewat application layer. Jangan akses DB/schema/Drizzle langsung.'
						}
					]
				}
			]
		}
	},
	// Izinkan SvelteKit melempar objek redirect/error
	{
		rules: {
			'@typescript-eslint/only-throw-error': [
				'error',
				{
					allow: [
						{ from: 'package', package: '@sveltejs/kit', name: 'redirect' },
						{ from: 'package', package: '@sveltejs/kit', name: 'error' }
					]
				}
			]
		}
	},

	{
		// Override atau tambah rule di sini kalau perlu
		rules: {}
	}
);
