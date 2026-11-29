import { z } from "zod";
import {
  optionalPersonNamePartSchema,
  personFamilyNameSchema,
  personPostnomSchema,
  personPrenomSchema,
  personUsernameSchema,
} from "./person-name";
export const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/,
);
export interface IUser {
  id: string;
  username?: string;
  email?: string;
  telephone?: string;
  nom: string;
  postnom: string;
  prenom?: string;
  dateOfBirth: Date;
  sexe: string;
  image?: string;
  password: string;
  statusUser: boolean;
  createdAt: Date;
  updatedAt: Date;
  address: string;
}

export const userSchema = z.object({
  id: z.string().optional(),
  studentId: z.string().optional(),
  username: personUsernameSchema,
  email: z.string().optional(),
  // Nom / postnom / prénom : jamais uniques (homonymes autorisés).
  nom: personFamilyNameSchema,
  postnom: personPostnomSchema,
  prenom: personPrenomSchema,
  dateOfBirth: z.date().optional(),
  sexe: z.string().min(4, { message: "Veuillez saisir le sexe" }),
  telephone: z.string().optional(),
  password: z.string().min(4, {
    message: "Le mot de passe dois avoir au moins 8 caractères",
  }),
  address: z.string().trim().min(1, { message: "Veuillez saisir l'adresse" }),
});
export const updateUserSchema = z.object({
  id: z.string(),
  username: personUsernameSchema.optional(),
  email: z.string().email().optional(),
  nom: optionalPersonNamePartSchema,
  postnom: optionalPersonNamePartSchema,
  prenom: optionalPersonNamePartSchema,
  dateOfBirth: z.date().optional(),
  sexe: z.string().optional(),
  telephone: z.string().optional(),
  address: z.string().optional(),
  password: z.string().optional(),
});
