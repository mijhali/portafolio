import { useTranslations } from "next-intl";

import { EncabezadoSeccion } from "@/components/encabezado-seccion";
import { TarjetaProyecto } from "@/components/proyectos/tarjeta-proyecto";
import { proyectos } from "@/data/projects";

export function Proyectos() {
  const t = useTranslations("Proyectos");
  const [destacado, ...resto] = proyectos;
  // En la grilla de dos columnas, un proyecto que queda solo al final va
  // ancho, como el destacado.
  const suelto = resto.length % 2 === 1 ? resto.at(-1) : undefined;
  const enGrilla = suelto ? resto.slice(0, -1) : resto;

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <EncabezadoSeccion
          id="proyectos-titulo"
          titulo={t("titulo")}
          bajada={t("bajada")}
        />
        <div className="mt-10 flex flex-col gap-6">
          {destacado && <TarjetaProyecto proyecto={destacado} ancha />}
          {enGrilla.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {enGrilla.map((proyecto) => (
                <TarjetaProyecto key={proyecto.slug} proyecto={proyecto} />
              ))}
            </div>
          )}
          {suelto && <TarjetaProyecto proyecto={suelto} ancha />}
        </div>
      </div>
    </section>
  );
}
