interface SubSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function SubSection({ id, title, children }: SubSectionProps) {
  return (
    <section id={id} className="py-4 ml-2">
      <h3 className="group flex items-center text-xl font-semibold text-foreground mb-3 border-l-2 border-primary/50 pl-3">
        <a href={`#${id}`} className="hover:text-primary transition-colors">
          {title}
        </a>
        <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted text-base">
          #
        </span>
      </h3>
      <div className="space-y-3 text-foreground/85 leading-relaxed">{children}</div>
    </section>
  );
}
