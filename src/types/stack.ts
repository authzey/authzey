export type Framework = 'nextjs' | 'nestjs' | 'express' | 'expo' | 'remix' | 'sveltekit' | 'nuxt' | 'hono'
export type ORM = 'prisma' | 'drizzle' | 'typeorm' | 'mongoose' | null
export type Runtime = 'node' | 'bun' | 'edge'
export type Router = 'app' | 'pages' | null

export interface StackProfile {
  framework: Framework
  frameworkVersion: string | null
  router: Router
  orm: ORM
  runtime: Runtime
  language: 'typescript' | 'javascript'
  packageManager: 'npm' | 'yarn' | 'pnpm' | 'bun'
  projectRoot: string
  srcDir: string | null
  existingProviders: string[]
}
