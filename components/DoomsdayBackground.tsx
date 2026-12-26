import styles from "../app/doomsdaybg/doomsdaybg.module.css";

// Fractures spreading from the point where the two worlds collide (0,0)
const cracks = [
  "M0 0 L-14 -62 L8 -118 L-22 -196 L-6 -262 L-41 -355 L-30 -500",
  "M0 0 L19 58 L-3 131 L31 204 L14 289 L52 372 L38 500",
  "M0 0 L-71 24 L-128 2 L-204 47 L-291 39 L-374 92 L-500 108",
  "M0 0 L64 -33 L139 -21 L198 -79 L287 -88 L351 -142 L500 -171",
  "M-22 -196 L-78 -241 L-91 -310 L-160 -372",
  "M31 204 L97 241 L118 318 L189 367",
  "M-204 47 L-236 108 L-309 141",
  "M198 -79 L214 -152 L279 -207",
];

export default function DoomsdayBackground() {
  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.glow} />
      <svg className={styles.collision} viewBox="-500 -500 1000 1000">
        <g className={styles.worldLeft}>
          <circle cx="-190" r="250" />
          <circle cx="-190" r="262" strokeDasharray="2 14" />
          <ellipse cx="-190" rx="250" ry="82" />
          <ellipse cx="-190" rx="92" ry="250" />
        </g>
        <g className={styles.worldRight}>
          <circle cx="190" r="250" />
          <circle cx="190" r="262" strokeDasharray="2 14" />
          <ellipse cx="190" rx="250" ry="82" />
          <ellipse cx="190" rx="92" ry="250" />
        </g>
        <g className={styles.cracks}>
          {cracks.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
      <div className={styles.embers} />
      <div className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  );
}
