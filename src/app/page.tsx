import Hero from "@/features/home/ui/Hero";
import QuickLinks from "@/features/home/ui/QuickLinks";
import InstitutionIntro from "@/features/home/ui/InstitutionIntro";
import LevelsHighlight from "@/features/home/ui/LevelsHighlight";
import PhotoCarousel from "@/features/home/ui/PhotoCarousel";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Momentos institucionales</h2>
            <p className="mt-4 text-lg text-ink/60 max-w-2xl font-medium">
              Galería de actividades, logros y vida escolar de nuestra comunidad.
            </p>
          </div>
          <PhotoCarousel />
        </div>
      </section>

      <QuickLinks />
      <InstitutionIntro />
      <LevelsHighlight />
    </>
  );
}
