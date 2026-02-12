type Variant = "primary" | "secondary" | "outline";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
};

export default function Button({ variant = "primary", className, ...props }: Props) {
    const base =
        "inline-flex items-center justify-center rounded-xl px-6 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
    const styles: Record<Variant, string> = {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "border-2 border-primary text-primary hover:bg-primary/5",
    };

    return <button className={`${base} ${styles[variant]} ${className ?? ""}`} {...props} />;
}
