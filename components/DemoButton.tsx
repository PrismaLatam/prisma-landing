import { DEMO_URL } from "@/lib/config";

/**
 * Llamada a la acción principal. Sobre fondo claro va en Ink (botón principal
 * del manual); sobre Ink va en Cyan con texto Ink, el único uso del Cyan como
 * fondo de un control.
 */
export function DemoButton({
  variant = "primary",
  className = "",
}: {
  variant?: "primary" | "onDark";
  className?: string;
}) {
  const styles =
    variant === "onDark"
      ? "bg-cyan-brand text-ink hover:bg-cyan-300"
      : "bg-ink text-white hover:bg-slate-800";

  return (
    <a
      href={DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${styles} ${className}`}
    >
      Agendar una demo
    </a>
  );
}
