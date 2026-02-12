import Link from "next/link";
import Button from "@/shared/ui/Button";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#7A0E12] via-[#A10F14] to-[#C4161C] py-24 md:py-32">
            {/* Overlay Layers */}
            <div className="absolute inset-0 bg-black/10 z-0" />

            {/* Decorative Subtle Blurs */}
            <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-white/5 blur-3xl z-0" />
            <div className="absolute -bottom-32 -left-32 w-[560px] h-[560px] rounded-full bg-white/5 blur-2xl z-0 opacity-40" />

            <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8 text-center md:text-left">
                <div className="flex flex-col items-center md:items-start text-white">
                    <p className="text-xs md:text-sm font-extrabold uppercase tracking-widest text-white/60 mb-6 drop-shadow-sm">
                        MACARÍ, MELGAR – PUNO
                    </p>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl text-white">
                        Formación con valores para <br className="hidden sm:block" />
                        <span className="text-white/90 italic">nuestra comunidad</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed font-medium">
                        Información oficial, comunicados y actividades de la institución educativa líder en formación integral y excelencia académica.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Link href="/admisiones" className="w-full sm:w-auto">
                            <Button className="w-full bg-white !text-[#B81418] font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-white/90 transition-all text-lg border-none active:scale-[0.98]">
                                Admisiones
                            </Button>
                        </Link>
                        <Link href="/institucion" className="w-full sm:w-auto">
                            <Button variant="outline" className="w-full border border-white/80 text-white px-6 py-3 rounded-xl hover:bg-white/10 transition-all text-lg backdrop-blur-sm active:scale-[0.98]">
                                Conócenos
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
