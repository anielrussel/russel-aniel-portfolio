type Props = {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} className="mt-4 border-t border-line py-10">
      <h2 className="mb-5 font-mono text-xs lowercase text-muted">
        <span>{String(index).padStart(2, "0")}</span> — {title}
      </h2>
      {children}
    </section>
  );
}
