import { card } from "./ui";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {certifications.map((c) => (
        <article key={c.name} className={card}>
          <h3 className="font-semibold">{c.name}</h3>
          <p className="text-muted">{c.issuer} · {c.year}</p>
          {c.href && <a href={c.href} target="_blank" rel="noreferrer" className="hover:underline">Verify ↗</a>}
        </article>
      ))}
    </div>
  );
}
