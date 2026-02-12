import Section from "@/shared/ui/Section";
import Card from "@/shared/ui/Card";

const items = [
    { title: "Admisiones", description: "Proceso, requisitos y fechas.", href: "/admisiones" },
    { title: "Niveles", description: "Inicial, Primaria y Secundaria.", href: "/niveles" },
    { title: "Trámites", description: "Solicitudes y documentos.", href: "/tramites" },
    { title: "Contacto", description: "Canales oficiales de comunicación.", href: "/contacto" },
];

export default function QuickLinks() {
    return (
        <Section title="Accesos rápidos" subtitle="Lo más buscado por familias y estudiantes.">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((i) => (
                    <Card key={i.href} title={i.title} description={i.description} href={i.href} />
                ))}
            </div>
        </Section>
    );
}
