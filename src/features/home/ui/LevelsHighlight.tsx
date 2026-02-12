import Section from "@/shared/ui/Section";
import Card from "@/shared/ui/Card";

const levels = [
    { title: "Inicial", description: "Aprendizaje a través del juego y descubrimiento." },
    { title: "Primaria", description: "Bases sólidas, proyectos y formación en valores." },
    { title: "Secundaria", description: "Pensamiento crítico, orientación y habilidades para la vida." },
];

export default function LevelsHighlight() {
    return (
        <Section title="Niveles educativos" subtitle="Conoce nuestra propuesta por nivel.">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {levels.map((l) => (
                    <Card key={l.title} title={l.title} description={l.description} href="/niveles" />
                ))}
            </div>
        </Section>
    );
}
