import type { CSSProperties } from "react";
import {
  FileText,
  FileSpreadsheet,
  Mail,
  FileArchive,
  type LucideIcon,
} from "lucide-react";

/**
 * Ilustración del hero: la idea de la marca hecha literal. Archivos dispersos
 * entran por la izquierda, pasan por el prisma (el isotipo en sus tres capas)
 * y salen ordenados en un cuadro de pólizas.
 *
 * La geometría vertical es fija para que los haces de luz lleguen al centro de
 * cada fila del cuadro: barra 48 px + encabezado 36 px + 5 filas de 44 px +
 * total 52 px = 356 px.
 *
 * La animación (una sola, al cargar) vive en globals.css bajo las clases pb-*.
 * Con movimiento reducido se ve el estado final, quieto.
 */

const BAND_H = 356;
const ROW_Y = [106, 150, 194, 238, 282]; // centro de cada fila del cuadro
const PRISM_Y = 194;

type Chip = {
  name: string;
  icon: LucideIcon;
  y: number; // centro vertical, en px
  right: number; // distancia al borde derecho de la columna, en px
  wideOnly?: boolean; // solo en pantallas anchas (xl)
};

// Todos rectos y paralelos, a 48 px entre centros, centrados en el prisma.
// Los de índice par se ven también en lg, y también quedan parejos (96 px).
const CHIPS: Chip[] = [
  { name: "Póliza TRDM 2025 final (2).pdf", icon: FileText, y: 50, right: 40 },
  { name: "RE: RE: renovación RC urgente", icon: Mail, y: 98, right: 72, wideOnly: true },
  { name: "cuadro_seguros_v7_FINAL.xlsx", icon: FileSpreadsheet, y: 146, right: 4 },
  { name: "tasas de cambio marzo.xlsx", icon: FileSpreadsheet, y: 194, right: 56, wideOnly: true },
  { name: "fotos siniestro bodega.zip", icon: FileArchive, y: 242, right: 16 },
  { name: "recomendaciones 2024.docx", icon: FileText, y: 290, right: 64, wideOnly: true },
  { name: "Endoso 3 flota.pdf", icon: FileText, y: 338, right: 28 },
];

type Fila = {
  pais: string;
  ramo: string;
  prima: string;
  vence: string;
  tono: "error" | "aviso" | "neutro";
};

const FILAS: Fila[] = [
  { pais: "Colombia", ramo: "Todo riesgo", prima: "COP 1.250.000.000", vence: "12 días", tono: "error" },
  { pais: "México", ramo: "RC general", prima: "MXN 2.480.000", vence: "28 días", tono: "aviso" },
  { pais: "Perú", ramo: "Transporte", prima: "PEN 186.400", vence: "45 días", tono: "neutro" },
  { pais: "Chile", ramo: "Automóviles", prima: "CLP 96.500.000", vence: "63 días", tono: "neutro" },
  { pais: "Ecuador", ramo: "Incendio", prima: "USD 18.200", vence: "81 días", tono: "neutro" },
];

// Colores de estado del manual: fondo claro + texto en el tono oscuro derivado.
const TONO: Record<Fila["tono"], string> = {
  error: "bg-red-50 text-red-700",
  aviso: "bg-amber-50 text-amber-700",
  neutro: "bg-slate-100 text-slate-600",
};

const GRID_COLS =
  "grid-cols-[5.5rem_1fr_5rem] sm:grid-cols-[5.5rem_1fr_9.5rem_5rem]";

/** Punta arriba, como el isotipo. */
function hexPoints(cx: number, cy: number, r: number) {
  const w = 0.866 * r;
  return [
    [cx, cy - r],
    [cx + w, cy - r / 2],
    [cx + w, cy + r / 2],
    [cx, cy + r],
    [cx - w, cy + r / 2],
    [cx - w, cy - r / 2],
  ]
    .map((p) => p.join(","))
    .join(" ");
}

/**
 * El prisma: las tres capas del isotipo (Cyan 40 %, Teal 80 % y la del frente),
 * desplazadas en diagonal. Sobre Ink, la capa del frente va en blanco, como la
 * versión blanca del logo. Las capas se encienden en orden.
 */
function Prism({ size = 128 }: { size?: number }) {
  const r = 40;
  const o = 10; // desplazamiento entre capas: algo más que el isotipo, para que se lean a este tamaño
  const c = 56;
  return (
    <svg viewBox="0 0 128 128" width={size} height={size} aria-hidden="true">
      <polygon
        className="pb-anim pb-layer pb-layer-1"
        style={{ "--o": 0.4 } as CSSProperties}
        points={hexPoints(c + o, c + o, r)}
        fill="#06B6D4"
      />
      <polygon
        className="pb-anim pb-layer pb-layer-2"
        style={{ "--o": 0.8 } as CSSProperties}
        points={hexPoints(c, c, r)}
        fill="#0891B2"
      />
      <polygon
        className="pb-anim pb-layer pb-layer-3"
        style={{ "--o": 1 } as CSSProperties}
        points={hexPoints(c - o, c - o, r)}
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FileChip({ chip, index, inline = false }: { chip: Chip; index: number; inline?: boolean }) {
  const Icon = chip.icon;
  const style = {
    "--d": `${0.1 + index * 0.06}s`,
    ...(inline ? {} : { top: chip.y - 15, right: chip.right }),
  } as CSSProperties;
  return (
    <span
      className={`pb-anim pb-chip ${inline ? "" : "absolute"} inline-flex h-[30px] max-w-full items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 text-[13px] text-slate-300`}
      style={style}
    >
      <Icon size={16} strokeWidth={1.6} className="shrink-0 text-slate-400" />
      <span className="truncate">{chip.name}</span>
    </span>
  );
}

function CuadroDePolizas() {
  return (
    <div className="overflow-hidden rounded-xl bg-white text-ink">
      <div className="flex h-12 items-center justify-between border-b border-slate-200 px-5">
        <span className="text-sm font-semibold tracking-[0.06em]">Pólizas vigentes</span>
        <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-medium text-teal-text">
          Todos los países
        </span>
      </div>
      <div className={`grid h-9 items-center ${GRID_COLS} gap-3 px-5 text-xs font-medium text-slate-500`}>
        <span>País</span>
        <span>Ramo</span>
        <span className="hidden text-right sm:block">Prima</span>
        <span className="text-right">Vence en</span>
      </div>
      {FILAS.map((f, i) => (
        <div
          key={f.pais}
          className={`pb-anim pb-row grid h-11 items-center ${GRID_COLS} gap-3 border-t border-slate-100 px-5 text-[13px]`}
          style={{ "--d": `${1.6 + i * 0.08}s` } as CSSProperties}
        >
          <span className="font-medium">{f.pais}</span>
          <span className="truncate text-slate-600">{f.ramo}</span>
          <span className="hidden text-right tabular-nums text-slate-700 sm:block">{f.prima}</span>
          <span className="text-right">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${TONO[f.tono]}`}>
              {f.vence}
            </span>
          </span>
        </div>
      ))}
      <div
        className="pb-anim pb-row flex h-[52px] items-center justify-between border-t border-slate-200 bg-slate-50 px-5"
        style={{ "--d": "2.1s" } as CSSProperties}
      >
        <span className="text-[13px] text-slate-600">Prima vigente total, en USD</span>
        <span className="text-[15px] font-semibold tabular-nums">USD 620.400</span>
      </div>
    </div>
  );
}

export function PrismBand() {
  return (
    <div
      role="img"
      aria-label="Ilustración: pólizas en PDF, archivos de Excel y correos dispersos pasan por el prisma de PRISMA y salen ordenados en un cuadro de pólizas vigentes por país, con su prima y sus días al vencimiento."
    >
      {/* Pantallas anchas: archivos → prisma → cuadro, en una sola línea */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_180px_480px] xl:grid-cols-[1fr_240px_520px]">
        <div className="relative" style={{ height: BAND_H }}>
          {CHIPS.map((chip, i) => (
            <span key={chip.name} className={chip.wideOnly ? "hidden xl:block" : undefined}>
              <FileChip chip={chip} index={i} />
            </span>
          ))}
        </div>

        <div className="relative" style={{ height: BAND_H }}>
          <svg
            viewBox={`0 0 100 ${BAND_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Luz difusa: llega desde cada archivo */}
            {CHIPS.map((chip) => (
              <line
                key={chip.name}
                className={`pb-anim pb-beam-in ${chip.wideOnly ? "hidden xl:inline" : ""}`}
                x1="0"
                y1={chip.y}
                x2="50"
                y2={PRISM_Y}
                stroke="#64748B"
                strokeOpacity="0.55"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {/* Luz ordenada: sale hacia cada fila del cuadro */}
            {ROW_Y.map((y) => (
              <line
                key={y}
                className="pb-anim pb-beam-out"
                x1="50"
                y1={PRISM_Y}
                x2="100"
                y2={y}
                stroke="#06B6D4"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ top: PRISM_Y }}
          >
            <Prism />
          </div>
        </div>

        <CuadroDePolizas />
      </div>

      {/* Pantallas angostas: archivos arriba, prisma, cuadro abajo */}
      <div className="lg:hidden">
        <div className="flex flex-wrap gap-2">
          {CHIPS.filter((c) => !c.wideOnly).map((chip, i) => (
            <FileChip key={chip.name} chip={chip} index={i} inline />
          ))}
        </div>
        <div className="my-6 flex justify-center">
          <Prism size={72} />
        </div>
        <CuadroDePolizas />
      </div>
    </div>
  );
}
