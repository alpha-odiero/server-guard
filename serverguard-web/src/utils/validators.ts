export function isNonEmptyString(v: unknown): v is string { return typeof v === 'string' && v.trim().length > 0 }
export function isSeverity(v: unknown): boolean { return ['critical','high','medium','low','info'].includes(String(v)) }
export function safeJsonParse<T>(text: string): { ok: true; value: T } | { ok: false; error: string } {
  try { return { ok: true, value: JSON.parse(text) as T } } catch (e) { return { ok: false, error: e instanceof Error ? e.message : 'Invalid JSON' } }
}
