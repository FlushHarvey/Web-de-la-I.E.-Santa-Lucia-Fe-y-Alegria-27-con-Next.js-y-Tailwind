type Props = {
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
    variant?: "white" | "soft";
};

export default function Section({ title, subtitle, children, className, variant = "white" }: Props) {
    const bgStyles = {
        white: "bg-background",
        soft: "bg-muted",
    };

    return (
        <section className={`py-12 sm:py-16 lg:py-20 ${bgStyles[variant]} ${className ?? ""}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {(title || subtitle) && (
                    <header className="mb-12 text-center md:text-left">
                        {title && (
                            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="mt-4 text-lg text-foreground/70 max-w-2xl leading-relaxed">
                                {subtitle}
                            </p>
                        )}
                    </header>
                )}
                {children}
            </div>
        </section>
    );
}
