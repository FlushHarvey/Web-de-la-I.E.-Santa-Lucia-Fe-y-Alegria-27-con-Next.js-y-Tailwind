import Section from "@/shared/ui/Section";
import Card from "@/shared/ui/Card";
import { siteConfig } from "@/config/site";

export default function InstitutionPage() {
    return (
        <main className="pt-20">
            {/* Small Hero Section */}
            <section className="relative bg-primary py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-deep opacity-95" />
                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
                        Institución Educativa <br className="hidden sm:block" />
                        Santa Lucía Fe y Alegría Nº 27
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-primary-foreground/90 font-medium">
                        Educación pública de calidad con valores, innovación y compromiso comunitario.
                    </p>
                </div>
            </section>

            {/* Sobre Nosotros */}
            <Section
                title="Sobre Nosotros"
                className="bg-background"
            >
                <div className="grid gap-12 lg:grid-cols-2 items-center">
                    <div className="space-y-6">
                        <p className="text-lg text-foreground/80 leading-relaxed font-medium">
                            La Institución Educativa Santa Lucía Fe y Alegría Nº 27 se encuentra ubicada en el distrito de Macarí, provincia de Melgar, región Puno. Brindamos educación pública y gratuita a niños, niñas, adolescentes y jóvenes, comprometidos con una formación integral basada en valores, innovación y servicio a la comunidad.
                        </p>
                        <p className="text-lg text-foreground/80 leading-relaxed">
                            Formamos parte del movimiento <span className="text-primary font-bold">Fe y Alegría</span>, una red educativa sin fines de lucro vinculada a la Compañía de Jesús, que trabaja por una educación de calidad en contextos de mayor vulnerabilidad.
                        </p>
                    </div>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video border-8 border-muted">
                        <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                            <span className="text-primary/20 font-bold text-2xl uppercase tracking-widest italic select-none">Espacio para Imagen Institucional</span>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Nuestra Identidad */}
            <Section
                title="Nuestra Identidad"
                subtitle="Brindamos formación integral en todos los niveles educativos obligatorios."
                variant="soft"
            >
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    <Card
                        title="Inicial"
                        description="Formación en los primeros años con enfoque en desarrollo integral, juego y descubrimiento temprano."
                    />
                    <Card
                        title="Primaria"
                        description="Desarrollo de competencias académicas sólidas, habilidades sociales y cimiento profundo de valores."
                    />
                    <Card
                        title="Secundaria"
                        description="Formación académica con innovación tecnológica, investigación, pensamiento crítico y liderazgo juvenil."
                    />
                </div>
            </Section>

            {/* Enfoque Educativo */}
            <Section title="Enfoque Educativo">
                <div className="flex flex-col lg:flex-row gap-12 lg:items-center">
                    <div className="flex-1 space-y-8">
                        <p className="text-xl font-semibold text-primary">Nuestros pilares fundamentales:</p>
                        <ul className="grid gap-4 sm:grid-cols-2">
                            {[
                                "Educación en valores",
                                "Innovación tecnológica",
                                "Desarrollo sostenible",
                                "Proyectos como biohuertos escolares",
                                "Participación en actividades deportivas"
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-4 group">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                                        <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-lg font-medium text-foreground/90">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex-1 bg-primary p-12 rounded-[2.5rem] shadow-xl text-primary-foreground text-center lg:text-left">
                        <h4 className="text-2xl font-bold mb-4">Compromiso con la Excelencia</h4>
                        <p className="text-lg opacity-90 leading-relaxed font-medium">
                            Nos esforzamos cada día por brindar una experiencia educativa transformadora que prepare a nuestros estudiantes para los desafíos globales con raíces locales fuertes.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Comunidad */}
            <Section variant="soft">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-3xl font-extrabold text-foreground md:text-5xl">Comunidad</h2>
                    <p className="text-xl text-foreground/80 leading-relaxed font-medium">
                        Nuestra institución es reconocida por su trayectoria educativa en la provincia de Melgar y por su compromiso con la educación comunitaria. Participamos activamente en eventos culturales, sociales y deportivos que fortalecen el desarrollo integral de nuestros estudiantes.
                    </p>
                    <div className="pt-6 border-t border-primary/10">
                        <p className="text-lg text-primary font-bold italic">
                            Invitamos cordialmente a toda la comunidad a visitar este sitio web oficial, que se actualizará constantemente con información, actividades y logros institucionales.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Información de Contacto */}
            <Section title="Información de Contacto">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <ContactCard
                        label="Dirección"
                        value="Macarí, Melgar, Puno – Perú"
                    />
                    <ContactCard
                        label="Teléfono"
                        value="951 594 566"
                    />
                    <ContactCard
                        label="Correo"
                        value="feyalegria27@gmail.com"
                    />
                    <ContactCard
                        label="Canal Oficial"
                        value="wa.me/51930608663"
                    />
                </div>

                <div className="mt-16 p-8 rounded-3xl bg-muted/30 border border-primary/5 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-primary/60 mb-2">Visita nuestra web oficial</p>
                    <a
                        href="https://feyalegria27.edu.pe"
                        target="_blank"
                        className="text-2xl sm:text-3xl font-extrabold text-primary hover:underline transition-all"
                    >
                        feyalegria27.edu.pe
                    </a>
                </div>
            </Section>
        </main>
    );
}

function ContactCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="p-6 rounded-2xl border border-border bg-card shadow-sm hover:border-primary/20 transition-all">
            <p className="text-xs font-extrabold uppercase tracking-widest text-primary/70 mb-2">{label}</p>
            <p className="text-lg font-bold text-foreground leading-tight">{value}</p>
        </div>
    );
}
