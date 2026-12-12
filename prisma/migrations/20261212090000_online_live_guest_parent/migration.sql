-- Réunion en ligne : les parents d'élèves peuvent aussi être invités.
ALTER TYPE "OnlineLiveGuestRole" ADD VALUE IF NOT EXISTS 'PARENT';
