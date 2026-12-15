import type { ReactNode } from "react";
import {
  ScanText,
  Table2,
  Earth,
  BellRing,
  Siren,
  MailCheck,
  ChartColumn,
  ClipboardCheck,
  Calculator,
} from "lucide-react";
import { Header } from "@/components/Header";
import { DemoButton } from "@/components/DemoButton";
import { PrismBand } from "@/components/PrismBand";
import { HexWatermark } from "@/components/HexPattern";
import { Footer } from "@/components/Footer";

// Íconos del manual: trazo 1,6 y un solo color (Ink sobre fondo claro).
const ICON_PROPS = { size: 20, strokeWidth: 1.6, "aria-hidden": true } as const;

const H2 =
  "max-w-3xl text-balance text-[1.75rem] font-semibold leading-tight tracking-[0.06em] lg:text-[2.25rem]";
const INTRO = "mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600";

// Países con los que trabaja PRISMA: cada uno con su moneda, su identificación
// tributaria y su tasa de cambio oficial. Fuente única para toda la página.
const PAISES_TABLA = [
  { pais: "México", moneda: "Peso mexicano", codigos: ["MXN"], id: "RFC", tasa: "Banxico, tipo de cambio FIX" },
  { pais: "Colombia", moneda: "Peso colombiano", codigos: ["COP"], id: "NIT", tasa: "TRM de la Superintendencia Financiera" },
  { pais: "Perú", moneda: "Sol", codigos: ["PEN"], id: "RUC", tasa: "Banco Central de Reserva del Perú" },
  { pais: "Ecuador", moneda: "Dólar", codigos: ["USD"], id: "RUC", tasa: "No aplica: usa dólares" },
  { pais: "Chile", moneda: "Peso chileno y UF", codigos: ["CLP", "UF"], id: "RUT", tasa: "Banco Central de Chile: dólar observado y UF" },
  { pais: "Argentina", moneda: "Peso argentino", codigos: ["ARS"], id: "CUIT", tasa: "BCRA, tipo de cambio mayorista" },
  { pais: "Uruguay", moneda: "Peso uruguayo", codigos: ["UYU"], id: "RUT", tasa: "Banco Central del Uruguay" },
];

const PAISES = PAISES_TABLA.map((p) => p.pais);

// Lista de países en negrita (Space Grotesk 600, Ink), con comas e "y" en peso normal.
const PAISES_DESTACADOS = PAISES.map((pais, i) => (
  <span key={pais}>
    <strong className="font-semibold text-ink">{pais}</strong>
    {i < PAISES.length - 2 ? ", " : i === PAISES.length - 2 ? " y " : ""}
  </span>
));

type Funcion = { icon: ReactNode; titulo: string; texto: ReactNode };
type Fila = { dolor: { titulo: string; texto: string }; funciones: Funcion[] };

// Cada dolor, en la misma fila que las funciones de PRISMA que lo resuelven.
const QUE_RESUELVE: Fila[] = [
  {
    dolor: {
      titulo: "Pólizas dispersas en 40 carpetas",
      texto:
        "PDF en correos, carpetas compartidas y escritorios, y un Excel copiado a mano que queda desactualizado al mes siguiente.",
    },
    funciones: [
      {
        icon: <ScanText {...ICON_PROPS} />,
        titulo: "Carga de pólizas con IA",
        texto:
          "Arrastras el PDF y PRISMA lee número, aseguradora, vigencias, prima, deducibles, tomador y asegurados. Revisas cada dato junto al PDF original: nada se guarda sin tu visto bueno.",
      },
      {
        icon: <Table2 {...ICON_PROPS} />,
        titulo: "Todo el programa en una tabla",
        texto:
          "Filtra por país, aseguradora, ramo, tomador o vigencia, abre el PDF original con un clic y baja a Excel lo que ves. Tus datos siguen siendo tuyos.",
      },
    ],
  },
  {
    dolor: {
      titulo: "Un Excel por país, una moneda por Excel",
      texto:
        "Para ver el programa regional, alguien busca tasas de cambio y cuadra a mano los archivos de cada país. Después, nadie sabe con qué tasa se sumó.",
    },
    funciones: [
      {
        icon: <Earth {...ICON_PROPS} />,
        titulo: "Varios países, una sola vista",
        texto: (
          <>
            Tu programa en {PAISES_DESTACADOS}, consolidado en USD o, país por
            país, en su moneda local. Las tasas oficiales llegan solas cada día
            y siempre ves cuál se usó en cada póliza.
          </>
        ),
      },
    ],
  },
  {
    dolor: {
      titulo: "Vencimientos que se pasan",
      texto:
        "Las alertas dependen de que alguien revise un archivo, y la renovación empieza cuando ya no queda tiempo.",
    },
    funciones: [
      {
        icon: <BellRing {...ICON_PROPS} />,
        titulo: "Avisos de vencimiento y renovaciones",
        texto:
          "Un correo a los 90, 60, 30 y 15 días de cada vencimiento. Cada renovación avanza como un proyecto, con cronograma, responsables y un correo por persona con solo sus preguntas.",
      },
    ],
  },
  {
    dolor: {
      titulo: "Siniestros que se quedan quietos",
      texto:
        "Un caso espera un documento y otro, al ajustador. Nadie sabe qué falta, a quién se le pidió ni cuánto ha pagado la aseguradora.",
    },
    funciones: [
      {
        icon: <Siren {...ICON_PROPS} />,
        titulo: "Siniestros de punta a punta",
        texto:
          "Del aviso a la indemnización: etapas, pendientes con responsable y fecha, anticipos y pagos de la aseguradora. Un caso sin movimiento por más de 15 días se marca solo.",
      },
      {
        icon: <MailCheck {...ICON_PROPS} />,
        titulo: "Pedidos de documentos con bitácora",
        texto:
          "PRISMA deja redactado el correo para pedir documentos y tú lo envías desde tu correo. La bitácora del caso guarda quién pidió qué, a quién, cuándo y quién respondió.",
      },
      {
        icon: <ChartColumn {...ICON_PROPS} />,
        titulo: "Siniestralidad de 5 años",
        texto:
          "Tus siniestros por año, ramo, país, sede y tomador: lo que pagaron las aseguradoras y lo que quedó a cargo de la empresa. Llegas a la renovación con los números en la mano.",
      },
    ],
  },
  {
    dolor: {
      titulo: "Recomendaciones que se quedan en el informe",
      texto:
        "La inspección deja recomendaciones, pero nadie registra cómo avanzan ni cuánto costó cerrarlas. En la renovación, la aseguradora pregunta y no hay respuesta.",
    },
    funciones: [
      {
        icon: <ClipboardCheck {...ICON_PROPS} />,
        titulo: "Hoja de vida de las recomendaciones",
        texto:
          "Cada recomendación de ingeniería con su responsable, su costo y cada avance con fecha. Al cerrarla, queda la historia completa: quién la avanzó, cuándo y cuánto costó.",
      },
    ],
  },
  {
    dolor: {
      titulo: "Cero visibilidad del costo del riesgo",
      texto:
        "Primas, deducibles, siniestros y costos administrativos viven en archivos distintos. Nadie ve cuánto le cuesta el riesgo a la empresa.",
    },
    funciones: [
      {
        icon: <Calculator {...ICON_PROPS} />,
        titulo: "TCOR: costo total del riesgo",
        texto:
          "Primas, deducibles, pérdidas no aseguradas, costos de administración y recomendaciones cumplidas, por año, ramo y país. Los siniestros entran solos.",
      },
    ],
  },
];

const ROLES = [
  {
    rol: "Risk managers",
    lema: "Control operativo total.",
    texto:
      "Vencimientos, siniestros y recomendaciones bajo control. Nada vence sin aviso, ningún caso se queda quieto sin que lo sepas y cada pendiente tiene responsable y fecha.",
  },
  {
    rol: "Responsables de seguros",
    lema: "Una sola fuente de verdad.",
    texto:
      "Se acabó transcribir pólizas a mano. La información entra una vez, queda ordenada y cualquiera del equipo la encuentra en segundos.",
  },
  {
    rol: "CFOs",
    lema: "Decisiones con datos.",
    texto:
      "El TCOR muestra cuánto cuesta realmente el riesgo de la compañía: primas, siniestros y gastos, comparables por año, ramo y país, en USD o en moneda local.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero: la promesa y la idea de la marca, del caos a la claridad */}
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 lg:pb-24 lg:pt-24">
            <h1 className="max-w-4xl text-[2.25rem] font-semibold leading-[1.1] tracking-[0.06em] sm:text-5xl lg:text-[3.5rem]">
              Todo tu programa de seguros en una sola vista
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              PRISMA convierte el caos de los archivos en claridad operativa.
              Pólizas, renovaciones, siniestros y costos de todos tus países, en
              un solo lugar.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <DemoButton variant="onDark" />
              <a
                href="#que-resuelve"
                className="text-sm font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white hover:decoration-white"
              >
                Ver qué resuelve
              </a>
            </div>
            <div className="mt-14 lg:mt-20">
              <PrismBand />
            </div>
          </div>
        </section>

        {/* Qué resuelve: cada dolor junto a las funciones que lo resuelven */}
        <section id="que-resuelve" className="scroll-mt-24 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className={H2}>
              Tu programa de seguros no debería vivir en 40 carpetas
            </h2>
            <p className={INTRO}>
              Gestionar seguros empresariales con correos y archivos de Excel
              tiene un costo real. Estos son los problemas que escuchamos todos
              los días, y lo que PRISMA hace con cada uno.
            </p>

            <div className="mt-14">
              <div className="hidden border-b border-slate-300 pb-3 text-sm font-medium lg:grid lg:grid-cols-[5fr_7fr] lg:gap-16">
                <span className="text-slate-500">Hoy</span>
                <span className="pl-[42px] text-teal-text">Con PRISMA</span>
              </div>

              {QUE_RESUELVE.map(({ dolor, funciones }) => (
                <div
                  key={dolor.titulo}
                  className="grid gap-6 border-b border-slate-200 py-10 lg:grid-cols-[5fr_7fr] lg:gap-16"
                >
                  <div>
                    <p className="mb-2 text-sm font-medium text-slate-500 lg:hidden">
                      Hoy
                    </p>
                    <h3 className="text-xl font-semibold tracking-[0.06em]">
                      {dolor.titulo}
                    </h3>
                    <p className="mt-3 max-w-md leading-relaxed text-slate-600">
                      {dolor.texto}
                    </p>
                  </div>

                  <div className="border-l-2 border-teal-brand pl-6 lg:pl-10">
                    <p className="mb-4 text-sm font-medium text-teal-text lg:hidden">
                      Con PRISMA
                    </p>
                    <ul className="space-y-6">
                      {funciones.map((f) => (
                        <li key={f.titulo} className="flex gap-4">
                          <span className="mt-0.5 shrink-0 text-ink">{f.icon}</span>
                          <div>
                            <h4 className="font-semibold">{f.titulo}</h4>
                            <p className="mt-1 leading-relaxed text-slate-600">
                              {f.texto}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Países: lo que PRISMA sabe de cada uno */}
        <section id="paises" className="scroll-mt-24 bg-slate-50 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className={H2}>Siete países, cada uno con sus reglas</h2>
            <p className={INTRO}>
              PRISMA conoce la moneda, la identificación tributaria y la tasa de
              cambio oficial de cada país. Ves tu programa consolidado en USD o,
              país por país, en su moneda local.
            </p>

            {/* Pantallas angostas: una lista apilada, para no esconder la columna de la tasa */}
            <ul className="mt-10 border-t border-slate-300 md:hidden">
              {PAISES_TABLA.map((p) => (
                <li key={p.pais} className="border-b border-slate-200 py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-ink">{p.pais}</span>
                    <span className="text-sm text-slate-500">
                      Identificación{" "}
                      <span className="font-medium text-ink">{p.id}</span>
                    </span>
                  </div>
                  <p className="mt-1 text-slate-700">
                    <span className="mr-2">{p.moneda}</span>
                    {p.codigos.map((c) => (
                      <span
                        key={c}
                        className="mr-1 inline-block rounded-full bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {c}
                      </span>
                    ))}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{p.tasa}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 hidden md:block">
              <table className="w-full text-left">
                <caption className="sr-only">
                  Países con los que trabaja PRISMA, con su moneda, su
                  identificación tributaria y la fuente de su tasa de cambio
                </caption>
                <thead>
                  <tr className="border-b border-slate-300 text-sm text-slate-500">
                    <th scope="col" className="pb-3 pr-6 font-medium">País</th>
                    <th scope="col" className="pb-3 pr-6 font-medium">Moneda</th>
                    <th scope="col" className="pb-3 pr-6 font-medium">Identificación</th>
                    <th scope="col" className="pb-3 font-medium">Tasa de cambio oficial</th>
                  </tr>
                </thead>
                <tbody>
                  {PAISES_TABLA.map((p) => (
                    <tr key={p.pais} className="border-b border-slate-200">
                      <th scope="row" className="py-4 pr-6 font-semibold text-ink">
                        {p.pais}
                      </th>
                      <td className="py-4 pr-6 text-slate-700">
                        <span className="mr-2">{p.moneda}</span>
                        {p.codigos.map((c) => (
                          <span
                            key={c}
                            className="mr-1 inline-block rounded-full bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-700"
                          >
                            {c}
                          </span>
                        ))}
                      </td>
                      <td className="py-4 pr-6 font-medium text-ink">{p.id}</td>
                      <td className="py-4 text-slate-600">{p.tasa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-500">
              El euro se convierte con la tasa del Banco Central Europeo. Las
              tasas llegan solas cada día, con su historia desde el año 2000, y
              puedes cargar una tasa propia, como la de presupuesto.
            </p>
          </div>
        </section>

        {/* Para quién */}
        <section id="para-quien" className="scroll-mt-24 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className={H2}>Hecho para quienes responden por el riesgo</h2>
            <p className={INTRO}>
              PRISMA trabaja del lado de tu empresa, independiente del corredor.
              No hace corretaje: ordena tu información para que la conversación
              con el corredor sea de igual a igual.
            </p>
            <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {ROLES.map((r) => (
                <div key={r.rol} className="border-t-2 border-ink pt-6">
                  <h3 className="text-xl font-semibold tracking-[0.06em]">{r.rol}</h3>
                  <p className="mt-4 text-lg font-medium">{r.lema}</p>
                  <p className="mt-2 leading-relaxed text-slate-600">{r.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-24">
          <HexWatermark className="-bottom-32 -right-20 h-[360px] w-[360px]" />
          <div className="relative mx-auto max-w-6xl px-4">
            <h2 className={H2}>Encuentra cualquier póliza en segundos</h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">
              Agenda una demo y mira tu programa de seguros en una sola vista.
            </p>
            <div className="mt-8">
              <DemoButton variant="onDark" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
