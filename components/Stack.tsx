import { row, tag } from "./ui";
import { stack } from "../data/portfolio";

export default function Stack() {
  return (
    <div>
      {stack.map((s) => (
        <div key={s.group} className={row}>
          <h3 className="text-muted">{s.group}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {s.items.map((i) => <li key={i} className={tag}>{i}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
