import { ColumnDef } from "@tanstack/react-table";
import { AttendanceSessionRow } from "../interface/Attendance";
import { Badge } from "@/components/ui/badge";

export const columns: ColumnDef<AttendanceSessionRow>[] = [
  {
    accessorKey: "date",
    header: "Date",

    filterFn: (row, id, value) => {
      if (!value?.start && !value?.end) return true;

      const rowDate = new Date(row.original.date);

      const start = value?.start ? new Date(value.start) : null;
      const end = value?.end ? new Date(value.end) : null;

      if (start && rowDate < start) return false;
      if (end && rowDate > end) return false;

      return true;
    },

    cell: ({ row }) => new Date(row.original.date).toLocaleDateString("fr-FR"),
  },

  {
    accessorKey: "nom",
    header: "Noms",

    filterFn: (row, id, value) => {
      if (!value) return true;

      const query = String(value).toLowerCase().trim();
      if (!query) return true;

      const haystack = [
        row.original.nom,
        row.original.cours,
        row.original.classe,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    },

    cell: ({ row }) => row.original.nom ?? "—",
  },
  {
    accessorKey: "cours",
    header: "Cours",

    cell: ({ row }) => row.original.cours ?? "—",
  },
  {
    accessorKey: "classe",
    header: "Classe",

    filterFn: (row, id, value) => {
      if (!value) return true;
      return (row.original.classe ?? "") === String(value);
    },

    cell: ({ row }) => row.original.classe ?? "—",
  },
  {
    accessorKey: "startTime",
    header: "Heure debut",

    cell: ({ row }) => {
      const d = new Date(row.original.startTime);

      return `${String(d.getUTCHours()).padStart(2, "0")}:${String(
        d.getUTCMinutes(),
      ).padStart(2, "0")}`;
    },
  },
  {
    accessorKey: "endTime",
    header: "Heure Fin",
    cell: ({ row }) => {
      const d = new Date(row.original.endTime);

      return `${String(d.getUTCHours()).padStart(2, "0")}:${String(
        d.getUTCMinutes(),
      ).padStart(2, "0")}`;
    },
  },
  {
    accessorKey: "type",
    header: "Type",

    filterFn: (row, id, value) => {
      if (!value) return true;
      return String(row.original.type ?? "").toLowerCase() === String(value);
    },

    cell: ({ row }) => {
      const type = String(row.original.type ?? "teacher").toLowerCase();

      const labels: Record<string, string> = {
        teacher: "Enseignant",
        student: "Élève",
        personnel: "Personnel",
      };

      const styles: Record<string, string> = {
        teacher: "bg-primary/14 text-primary",
        student: "bg-violet-100 text-violet-700",
        personnel: "bg-warning/14 text-warning-ink",
      };

      return (
        <Badge className={styles[type] ?? "bg-muted text-foreground"}>
          {labels[type] ?? type}
        </Badge>
      );
    },
  },

  {
    accessorKey: "isClosed",
    header: "Statut",

    filterFn: (row, id, value) => {
      if (!value) return true;

      const status = row.original.isClosed;

      if (status === null || status === undefined) return false;

      return status === (value === "true");
    },

    cell: ({ row }) =>
      row.original.isClosed ? (
        <Badge className="bg-destructive/14 text-destructive border-destructive/22 hover:bg-destructive/14">
          Fermée
        </Badge>
      ) : (
        <Badge className="bg-success/14 text-success-ink border-success/22 hover:bg-success/14">
          Ouverte
        </Badge>
      ),
  },
];
