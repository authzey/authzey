import type { StackProfile } from './stack.js'

export interface RouteTemplate {
  path: string
  content: string
}

export interface AuthPlan {
  stack: StackProfile
  providers: string[]
  packages: { install: string[]; devInstall: string[] }
  routes: RouteTemplate[]
  middlewarePatch: string | null
  schemaPatch: string | null
  envSchema: Record<string, string>
  clientFiles: RouteTemplate[]
}
