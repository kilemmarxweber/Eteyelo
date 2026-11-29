import { z } from "zod";

/**
 * Identité nominale d’une personne.
 *
 * RÈGLE : nom, prénom, postnom (et leur combinaison) ne sont JAMAIS
 * une condition d’unicité. Plusieurs personnes peuvent partager
 * exactement le même nom complet. L’unicité repose uniquement sur
 * id / username (matricule) / email lorsque requis métier.
 */

/** Nom de famille (requis). */
export const personFamilyNameSchema = z
  .string()
  .trim()
  .min(1, { message: "Veuillez saisir le nom" })
  .max(120, { message: "Le nom est trop long." });

/** Postnom — requis à la saisie formulaire, non unique. */
export const personPostnomSchema = z
  .string()
  .trim()
  .min(1, { message: "Veuillez saisir le postnom" })
  .max(120, { message: "Le postnom est trop long." });

/** Prénom — requis à la saisie formulaire, non unique. */
export const personPrenomSchema = z
  .string()
  .trim()
  .min(1, { message: "Veuillez saisir le prenom" })
  .max(120, { message: "Le prénom est trop long." });

/** Postnom / prénom facultatifs (inscription, API). */
export const optionalPersonNamePartSchema = z
  .string()
  .trim()
  .max(120)
  .optional()
  .or(z.literal(""));

/**
 * Matricule / code d’accès — format uniquement.
 * L’unicité est résolue côté serveur (suffixe -2, -3…) :
 * un homonyme ne doit jamais faire échouer la validation Zod.
 */
export const personUsernameSchema = z
  .string()
  .trim()
  .min(1, { message: "Veuillez saisir votre Code d'acces" })
  .max(80, { message: "Le code d'accès est trop long." });

export const personNameFieldsSchema = z.object({
  name: personFamilyNameSchema,
  postnom: personPostnomSchema,
  prenom: personPrenomSchema,
});

export const personNomFieldsSchema = z.object({
  nom: personFamilyNameSchema,
  postnom: personPostnomSchema,
  prenom: personPrenomSchema,
});
