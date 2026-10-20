/**
 * Lightweight HTML clean-up for CMS content (blog bodies) before it is
 * rendered with dangerouslySetInnerHTML.
 *
 * Blog HTML is written by admins, so this is defence in depth: if a CMS
 * account is ever compromised, injected scripts and inline event handlers are
 * removed instead of running on the public site. For stronger guarantees,
 * replace this with an allow-list library such as `sanitize-html`.
 */
export function sanitizeHtml(html?: string | null): string {
  if (!html) return "";

  return (
    html
      // Remove elements that can execute code or embed other documents.
      .replace(/<(script|object|embed|applet|base|meta|link)\b[\s\S]*?<\/\1\s*>/gi, "")
      .replace(/<(script|object|embed|applet|base|meta|link)\b[^>]*\/?>/gi, "")
      // Remove iframes except YouTube / Vimeo embeds over HTTPS.
      .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe\s*>/gi, (match) =>
        /\bsrc\s*=\s*["']https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com|player\.vimeo\.com)\//i.test(match)
          ? match.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
          : ""
      )
      // Clean attributes inside each opening tag (never touches the text between tags).
      .replace(/<[a-z][^<>]*>/gi, cleanTagAttributes)
  );
}

function cleanTagAttributes(tag: string): string {
  return (
    tag
      // Remove inline event handlers such as onclick= / onerror=.
      .replace(/[\s/]on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, " ")
      // Neutralise javascript:, vbscript: and data:text/html URLs.
      .replace(
        /\s(href|src|xlink:href|action|formaction)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi,
        (match, attr: string, _value, dq?: string, sq?: string, uq?: string) =>
          isDangerousUrl(dq ?? sq ?? uq ?? "") ? ` ${attr}="#"` : match
      )
  );
}

function isDangerousUrl(value: string): boolean {
  const decoded = value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);?/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&colon;/gi, ":")
    .replace(/&tab;|&newline;/gi, "")
    .replace(/[\s\u0000-\u001f]/g, "")
    .toLowerCase();
  return /^(javascript|vbscript|data:text\/html)/.test(decoded);
}

/**
 * Pulls valid JSON-LD blocks out of a CMS "meta" HTML string so they can be
 * rendered as structured data without injecting the raw HTML into the page.
 */
export function extractJsonLd(metaHtml?: string | null): unknown[] {
  if (!metaHtml) return [];
  const blocks: unknown[] = [];
  const re = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(metaHtml)) !== null) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch {
      // Skip invalid JSON instead of breaking the page.
    }
  }
  return blocks;
}

/** JSON.stringify for <script type="application/ld+json">, safe against "</script>" in values. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
