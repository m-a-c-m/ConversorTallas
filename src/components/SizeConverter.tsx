"use client";

import { useState } from "react";
import {
  audiences, convertSize, kinds, sizeTables, systems,
  type Audience, type Kind, type System,
} from "@/lib/sizeConverter";

const labels = {
  es: {
    clothing: "Ropa", shoes: "Calzado", men: "Hombre", women: "Mujer", kids: "Infantil",
    kind: "Tipo", audience: "Público", from: "Sistema de origen", size: "Talla de origen",
    choose: "Selecciona una talla", results: "Equivalencias", reference: "Tabla de referencia",
    empty: "Selecciona una talla de la lista para ver sus equivalencias.",
    multiple: "Esta etiqueta corresponde a varias filas de la tabla.",
    notice: "Las tallas varían según la marca y el modelo. Consulta su guía antes de comprar.",
    international: "Internacional",
    shoeSource: "Calzado Nike. Selección de la guía de tallas de hombre, mujer y niños mayores. CM/JP es la etiqueta japonesa de talla y puede diferir de la longitud real del pie. La letra Y indica talla juvenil de EE. UU.",
    menSource: "Chaquetas de traje. Tabla orientativa con tallas UK y US de pecho en pulgadas y etiquetas internacionales de referencia.",
    womenSource: "Vestidos. Tabla orientativa con la convención UK 8 = US 4 = EU 36. Las letras agrupan tallas contiguas.",
    kidsSource: "Prendas superiores de edad escolar. La talla EU indica estatura nominal en cm, la UK un intervalo de edad en años y la US una etiqueta numérica orientativa.",
    esNote: "En estas tablas, ES utiliza la misma etiqueta que EU.",
  },
  en: {
    clothing: "Clothing", shoes: "Shoes", men: "Men", women: "Women", kids: "Kids",
    kind: "Type", audience: "Audience", from: "Source system", size: "Source size",
    choose: "Choose a size", results: "Equivalent sizes", reference: "Reference chart",
    empty: "Choose a size from the list to see its equivalents.",
    multiple: "This label matches more than one row in the chart.",
    notice: "Sizes vary by brand and model. Check the brand’s size guide before buying.",
    international: "International",
    shoeSource: "Nike footwear. Selected rows from the men’s, women’s and older kids’ size charts. CM/JP is the Japanese size label and can differ from actual foot length. Y indicates US youth sizing.",
    menSource: "Suit jackets. Reference chart with UK and US chest sizes in inches and indicative international labels.",
    womenSource: "Dresses. Reference chart using the convention UK 8 = US 4 = EU 36. Letter sizes group adjacent sizes.",
    kidsSource: "School-age tops. EU labels denote nominal height in cm, UK labels give an age range in years and US numeric labels are indicative.",
    esNote: "In these charts, ES uses the same label as EU.",
  },
};

const selectClass = "min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-primary";

export default function SizeConverter({ locale }: { locale: string }) {
  const isEs = locale === "es";
  const t = labels[isEs ? "es" : "en"];
  const [kind, setKind] = useState<Kind>("clothing");
  const [audience, setAudience] = useState<Audience>("women");
  const [from, setFrom] = useState<System>("EU");
  const [size, setSize] = useState("");
  const rows = sizeTables[kind][audience];
  const options = [...new Set(rows.map((row) => row[from]))];
  const matches = convertSize(kind, audience, from, size);
  const format = (value: string) => isEs ? value.replace(".", ",") : value;
  const systemName = (system: System) =>
    system === "INT" ? (kind === "shoes" ? "CM/JP" : t.international) : system;
  const source = kind === "shoes" ? t.shoeSource : t[`${audience}Source`];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm text-text-muted">
          {t.kind}
          <select className={selectClass} value={kind} onChange={(event) => {
            setKind(event.target.value as Kind);
            setSize("");
          }}>
            {kinds.map((item) => <option key={item} value={item}>{t[item]}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm text-text-muted">
          {t.audience}
          <select className={selectClass} value={audience} onChange={(event) => {
            setAudience(event.target.value as Audience);
            setSize("");
          }}>
            {audiences.map((item) => <option key={item} value={item}>{t[item]}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm text-text-muted">
          {t.from}
          <select className={selectClass} value={from} onChange={(event) => {
            setFrom(event.target.value as System);
            setSize("");
          }}>
            {systems.map((system) => <option key={system} value={system}>{systemName(system)}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm text-text-muted">
          {t.size}
          <select className={selectClass} value={size} onChange={(event) => setSize(event.target.value)}>
            <option value="">{t.choose}</option>
            {options.map((option) => <option key={option} value={option}>{format(option)}</option>)}
          </select>
        </label>
      </div>
      <div role="status" aria-atomic="true" className="space-y-3 rounded-xl border border-primary/30 bg-primary/10 p-4">
        <h2 className="font-semibold text-white">{t.results}</h2>
        {!matches.length && <p className="text-sm text-text-muted">{t.empty}</p>}
        {matches.length > 1 && <p className="text-sm text-text-muted">{t.multiple}</p>}
        {matches.map((row) => (
          <dl key={row.EU} className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {systems.map((system) => (
              <div key={system}>
                <dt className="text-sm text-text-muted">{systemName(system)}</dt>
                <dd className="text-xl font-semibold text-white">{format(row[system])}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
      <p className="text-sm font-medium text-text-muted">{t.notice}</p>
      <details className="rounded-xl border border-border/40 p-3">
        <summary className="cursor-pointer rounded font-medium text-white focus-visible:outline-2 focus-visible:outline-primary">
          {t.reference}
        </summary>
        <p className="mt-3 text-sm text-text-muted">{source} {t.esNote}</p>
        <table className="mt-3 w-full table-fixed text-center text-xs text-white sm:text-sm">
          <caption className="sr-only">{t.reference} · {t[kind]} · {t[audience]}</caption>
          <thead>
            <tr className="border-b border-border/40">
              {systems.map((system) => (
                <th scope="col" key={system} className="break-words px-0.5 py-2">{systemName(system)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.EU} className={row[from] === size ? "bg-primary/15 font-semibold" : undefined}>
                <th scope="row" className="py-2 font-medium">{format(row.EU)}</th>
                {systems.slice(1).map((system) => (
                  <td key={system} className="py-2">{format(row[system])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
