/**
 * Replaces `{0}`, `{1}`, … in a template with the corresponding args.
 * Missing indices leave the placeholder unchanged.
 */
export function interpolateLocalizedString(
  template: string,
  args: (string | number)[]
): string {
  return template.replace(/\{(\d+)\}/g, (_match, index: string) => {
    const i = Number(index);
    return i >= 0 && i < args.length ? String(args[i]) : `{${i}}`;
  });
}
