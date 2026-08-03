/**
 * Helper to dynamically replace route param templates like `:id` with actual values
 */
export function buildPath(
  pathTemplate: string,
  params: Record<string, string | number>
): string {
  let result = pathTemplate;
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(`:${key}`, encodeURIComponent(String(value)));
  });
  return result;
}
