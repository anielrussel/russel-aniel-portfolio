import CommandMenu from "./CommandMenu";
// import ThemeToggle from "./ThemeToggle";

type Item = { label: string; href: string };

export default function Nav({ name, items }: { name: string; items: Item[] }) {
  return (
    <header className="sticky top-0 z-10 mx-auto flex max-w-180 flex-wrap items-center justify-between gap-2 border-b border-line bg-bg px-5 py-3">
      <a href="#top" className="font-semibold font-mono">
        {name}
      </a>
      <nav className="order-3 flex w-full gap-3.5 overflow-x-auto whitespace-nowrap text-muted">
        {items.map((i) => (
          <a key={i.href} href={i.href} className="hover:underline">
            {i.label}
          </a>
        ))}
      </nav>
      <div className="flex gap-2">
        <CommandMenu items={items} />
        {/* <ThemeToggle /> */}
      </div>
    </header>
  );
}
