export class VaultError extends Error {
  constructor(code, message, details) {
    super(message)
    this.name = 'VaultError'
    this.code = code
    if (details !== undefined) this.details = details
  }
}

export function asVaultError(error) {
  if (error instanceof VaultError) return error
  const message = error instanceof Error ? error.message : String(error)
  return new VaultError('operation-failed', message || 'Operation failed')
}
