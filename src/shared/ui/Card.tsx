import Link from "next/link";

type Props = {
    title: string;
    description?: string;
    href?: string;
    children?: React.ReactNode;
};

export default function Card({ title, description, href, children }: Props) {
    const content = (
        <div className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
            <h3 className="font-bold text-primary text-xl tracking-tight group-hover:text-primary/90">{title}</h3>
            {description && <p className="mt-3 text-foreground/80 leading-relaxed">{description}</p>}
            {children ? <div className="mt-4">{children}</div> : null}
        </div>
    );

    return href ? <Link href={href}>{content}</Link> : content;
}
