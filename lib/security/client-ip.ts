/**
 * Adresse IP du client derrière le reverse-proxy nginx du VPS.
 *
 * On ne prend JAMAIS la première valeur de X-Forwarded-For : le navigateur peut
 * l'écrire lui-même. nginx ajoute l'adresse réelle à la fin
 * (`proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;`)
 * et pose X-Real-IP (`proxy_set_header X-Real-IP $remote_addr;`).
 */
export function clientIpFromHeaders(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const last = parts[parts.length - 1];
    if (last) return last;
  }
  return "unknown";
}

export function clientIp(request: Request): string {
  return clientIpFromHeaders(request.headers);
}
