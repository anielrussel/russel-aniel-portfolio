import { btn } from "./ui";
import { profile, socials, stats } from "../data/portfolio";

export default function Hero() {
  return (
    <div id="top" className="grid gap-3 pt-14 pb-4">
      {profile.photo ? (
        <img
          className="size-60 object-cover"
          src={profile.photo}
          alt={profile.name}
        />
      ) : (
        <div
          className="size-60 rounded-full border border-line grid place-items-center text-2xl"
          aria-hidden="true"
        >
          {profile.name
            .replace(/[^\p{L} ]/gu, "")
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>
      )}
      <h1 className="text-3xl font-mono font-semibold tracking-tight">
        {profile.name}
      </h1>
      <p className="text-muted">
        {profile.role} · {profile.location}
      </p>
      <p>{profile.bio}</p>
      <div className="flex flex-wrap gap-2">
        {socials.map((s) => (
          <a
            key={s.label}
            className={btn}
            href={s.href}
            target="_blank"
            rel="noreferrer"
          >
            {s.label} ↗
          </a>
        ))}
        {profile.resume && (
          <a className={btn} href={profile.resume} download>
            Download CV ↓
          </a>
        )}
      </div>
      <dl className="mt-3 flex flex-wrap gap-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-muted">{s.label}</dt>
            <dd className="text-2xl font-semibold">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
