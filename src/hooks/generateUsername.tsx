/**
 * Propose un matricule/username à partir du type et des noms.
 * Ce n'est qu'une suggestion : le backend doit toujours appeler
 * getAvailableUsername pour garantir l'unicité du matricule seul.
 * Nom + prénom + postnom ne constituent jamais une contrainte d'unicité.
 */
export default function generateUsername(
  userType: string,
  nom: string,
  prenom: string
): string {
  let prefix;
  switch (userType) {
    case "Parent":
      prefix = "PRT";
      break;
    case "Student":
      prefix = "ELV";
      break;
    case "Teacher":
      prefix = "ENS";
      break;
    case "Admin":
      prefix = "ADM";
      break;
    case "Personnel":
      prefix = "PRS";
      break;
    default:
      prefix = "USR"; // Unknown type
  }
  const compactNom = nom.trim().toUpperCase().replace(/\s+/g, "");
  const compactPrenom = prenom.trim().toUpperCase().replace(/\s+/g, "");
  return `${prefix}-${compactNom}${compactPrenom}`;
}
