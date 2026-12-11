import { cn } from "@/lib/utils";

const NAME_COLORS = ["#5B8CFF", "#FF7AB6", "#FFB020", "#3DDC97", "#C084FC", "#38BDF8"];

export function nameColor(id: string) {
  let hash = 0;
  for (const char of id) hash = (hash + char.charCodeAt(0)) % NAME_COLORS.length;
  return NAME_COLORS[hash] ?? NAME_COLORS[0];
}

export function Avatar({
  name,
  image,
  size = "size-9",
}: {
  name: string;
  image: string | null;
  size?: string;
}) {
  return image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image}
      alt=""
      className={cn(size, "shrink-0 rounded-full border border-white/15 object-cover")}
    />
  ) : (
    <span
      className={cn(
        size,
        "grid shrink-0 place-items-center rounded-full border border-white/15 text-sm font-extrabold",
      )}
      style={{ background: nameColor(name) }}
    >
      {(name || "?").slice(0, 1).toUpperCase()}
    </span>
  );
}
