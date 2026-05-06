export interface FileDiff {
  path: string
  content: string
}

export interface PatchPlan {
  fileDiffs: FileDiff[]
  newFiles: FileDiff[]
  envAdditions: Record<string, string>
  verificationSteps: string[]
}
