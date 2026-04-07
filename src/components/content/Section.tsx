interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="py-8 first-of-type:pt-0">
      <h2 className="group flex items-center text-2xl font-bold text-foreground mb-4 border-l-4 border-primary pl-3">
        <a href={`#${id}`} className="hover:text-primary transition-colors">
          {title}
        </a>
        <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-muted text-lg">
          #
        </span>
      </h2>
      <div className="space-y-4 text-foreground/90 leading-relaxed">{children}</div>
    </section>
  );
}
