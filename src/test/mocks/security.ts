/** Payloads para testes de sanitização/XSS. Usar em testes que verificam escape de HTML. */
export const XSS_HTML_PAYLOADS = [
  '<script>alert("xss")</script>',
  '<img src=x onerror=alert(1)>',
  'javascript:alert(1)',
  '<svg onload=alert(1)>',
  '" onmouseover="alert(1)',
]
