export type CursorPage<T> = {
  items: T[];
  nextCursor: string | null;
};

export function encodeCursor(input: Record<string, string | number | Date>): string {
  return Buffer.from(JSON.stringify(input)).toString("base64url");
}

export function decodeCursor<T extends Record<string, unknown>>(cursor?: string): T | null {
  if (!cursor) return null;
  return JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as T;
}

export function takePlusOne(limit: number): number {
  return Math.min(Math.max(limit, 1), 100) + 1;
}
