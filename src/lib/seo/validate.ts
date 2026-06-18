export function validateJsonLd(value: string): {
  valid: boolean;
  parsed: unknown[] | null;
  error: string | null;
} {
  if (!value.trim()) {
    return { valid: true, parsed: [], error: null };
  }

  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) {
      return {
        valid: false,
        parsed: null,
        error: "JSON-LD must be a JSON array of schema objects.",
      };
    }
    return { valid: true, parsed, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    return { valid: false, parsed: null, error: message };
  }
}

export function isValidUrl(url: string): boolean {
  if (!url.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
