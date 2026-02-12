import Section from "@/shared/ui/Section";
import Card from "@/shared/ui/Card";

export default function InstitutionIntro() {
    return (
        <Section title="Nuestra institución" subtitle="Formando personas con valores y excelencia académica.">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
                <div className="rounded-2xl border border-primary/10 bg-muted/30 p-8 shadow-sm">
                    <p className="text-lg text-foreground/80 leading-relaxed italic">
                        "Somos una institución educativa comprometida con el aprendizaje, la convivencia y la
                        formación integral. Nuestra misión es guiar a cada estudiante hacia su mejor versión."
                    </p>
                </div>

                <div className="grid gap-6">
                    <Card title="Misión" description="Brindar una educación integral, inclusiva y de calidad que prepare a los estudiantes para los retos del futuro." />
                    <Card title="Visión" description="Ser una institución referente en innovación educativa y formación en valores a nivel nacional." />
                </div>
            </div>
        </Section>
    );
}
