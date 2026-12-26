import { row } from "./ui";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <ol>
      {experience.map((e) => (
        <li key={e.period + e.company} className={row}>
          <span className="text-muted">{e.period}</span>
          <div>
            <h3 className="font-semibold">
              {e.role} · {e.company}
            </h3>
            <div className="text-muted">
              {Array.isArray(e.detail) ? (
                <>
                  {e.detail.map((d, index) => (
                    <ul key={index}>
                      <li className="list-disc">{d}</li>
                    </ul>
                  ))}
                </>
              ) : (
                <p>{e.detail}</p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
