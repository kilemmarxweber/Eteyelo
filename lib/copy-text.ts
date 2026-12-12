/**
 * Copie un texte dans le presse-papiers.
 * `navigator.clipboard` n'existe qu'en HTTPS (ou localhost) et sur les
 * navigateurs récents : sinon, repli sur `execCommand("copy")`.
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission refusée : on tente le repli.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    // Dans une boîte de dialogue, rester dedans : le piège à focus
    // reprendrait le focus et annulerait la sélection.
    const host =
      document.activeElement?.closest("[role='dialog']") ?? document.body;
    host.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    host.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
