import { IUser, phoneRegex } from "./User"; // Importer l'interface IUser
import { IParent } from "./Parent"; // Importer l'interface IParent
import { IPaiement } from "./Paiement"; // Importer l'interface IPaiement

import { z } from "zod";
import {
  personFamilyNameSchema,
  personPostnomSchema,
  personPrenomSchema,
  personUsernameSchema,
} from "./person-name";
//import { StudentCategory } from "@/prisma/generated/prisma/client";

// Define StudentCategory enum locally to avoid importing Prisma client in client components
export const StudentCategoryEnum = z.enum([
  "NORMAL",
  "ORPHAN",
  "VIP",
  "SPONSORED",
  "GROUPE",
]);
export type StudentCategoryType = z.infer<typeof StudentCategoryEnum>;

export interface IStudent extends Omit<
  IUser,
  "password" | "memberId" | "userId" | "role"
> {
  placeOfBirth?: string | null;
  nationalite?: string | null;
  autreNationalite?: string | null;
  territoireAutreNationalite?: string | null;
  langue?: string | null;
  classCode?: string | null;
  className?: string | null;
  /** Id de la classe/groupe affiche (inscription preferentielle / annee courante). */
  classeId?: string | null;
  optionName?: string | null;
  classLevel?: string | null;
  classCycle?: string | null;
  schoolYearId?: string | null;
  schoolYearName?: string | null;
  /** Codes examen (année préférée / courante). */
  e13?: string | null;
  e80?: string | null;
  enrollmentYearIds?: string[];
  enrollments?: Array<{
    schoolYearId: string;
    schoolYearName: string;
    classeId?: string | null;
    classCode: string | null;
    className: string | null;
    optionName?: string | null;
    classLevel?: string | null;
    classCycle?: string | null;
    e13?: string | null;
    e80?: string | null;
    /** Date d'inscription (ClassEnrollment.createdAt). */
    createdAt?: Date | string | null;
  }>;
  sourceBranchName?: string | null;
  sourceBranchId?: string | null;
  isLinkedStudent?: boolean;
  paiement?: IPaiement[];
  parent?: IParent;
  category: StudentCategoryType;
  role?: string; // 👈 nouveau
  memberId: string; // 👈 ajouté
  userId: string; // 👈 ajouté
}

export const deleteStudentSchema = z.object({
  id: z.string(),
});

export const studentSchema = z.object({
  // Matricule : format seul — unicité résolue serveur (homonymes autorisés).
  username: personUsernameSchema,
  // Nom / postnom / prénom : jamais uniques.
  name: personFamilyNameSchema,
  postnom: personPostnomSchema,
  prenom: personPrenomSchema,
  dateOfBirth: z.date(),
  sexe: z.string().min(4, { message: "Veuillez saisir le sexe" }),
  telephone: z
    .string()
    .startsWith("+243")
    .regex(/^\+243\d{9}$/, "Numéro invalide (format +243XXXXXXXXX)"),
  address: z.string().trim().min(1, { message: "Veuillez saisir l'adresse" }),
  orgRole: z
    .string()
    .min(3, {
      message: "Veuillez assigner au moins un rôle",
    })
    .optional(),
  email: z.string(),
  memberId: z.string().optional(), // 👈 ajouté
  parentId: z.string().min(1, { message: "Veuillez selectionner un parent" }),
  placeOfBirth: z.string().trim().optional(),
  category: StudentCategoryEnum,
  studentId: z.string().optional(), // Ajout du champ parentId optionnel
});

export const updateStudentSchema = studentSchema.extend({
  studentId: z.string().optional(),
  memberId: z.string().optional(),
});
