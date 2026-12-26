import { card, tag } from "./ui";
import { projects } from "../data/portfolio";

export default function Projects() {
  console.log(projects.length);
  if (projects.length === 0) {
    return (
      <div className={`${card} border-dashed text-center`}>
        <p className="text-muted font-mono text-sm">{"// in progress"}</p>
        <h3 className="font-semibold">Projects coming soon</h3>
        <p className="text-muted">
          I&apos;m building something new. Check back soon, or say hello in the
          meantime.
        </p>
        <a href="#contact" className="hover:underline">
          Get in touch ↓
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {projects.map((p) => (
        <article key={p.title} className={card}>
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-muted">{p.summary}</p>
          <ul className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <li key={t} className={tag}>
                {t}
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Live ↗
              </a>
            )}
            {p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Code ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
