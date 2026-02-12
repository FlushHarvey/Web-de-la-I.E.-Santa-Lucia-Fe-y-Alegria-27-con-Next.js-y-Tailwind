import { siteConfig } from '@/config/site';

export default function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-white/70 py-16 px-4 border-t border-primary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center md:text-left">
                    <div className="space-y-6">
                        <h3 className="text-white text-2xl font-extrabold tracking-tight">{siteConfig.name}</h3>
                        <p className="text-base leading-relaxed opacity-80 max-w-sm">
                            {siteConfig.location}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-xl uppercase tracking-widest text-sm">Contacto</h4>
                        <ul className="text-base space-y-4">
                            <li className="flex items-center justify-center md:justify-start gap-3 hover:text-white transition-colors cursor-default">
                                {siteConfig.email}
                            </li>
                            <li className="flex items-center justify-center md:justify-start gap-3 hover:text-white transition-colors cursor-default">
                                {siteConfig.phone}
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-xl uppercase tracking-widest text-sm">Institución</h4>
                        <p className="text-base italic opacity-70 leading-relaxed font-serif">
                            "Comprometidos con la excelencia académica y la formación integral de líderes con valores."
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-16 pt-8 text-center text-xs tracking-[0.2em] uppercase opacity-30 font-bold">
                    <p>© {new Date().getFullYear()} {siteConfig.name}. Calidad educativa garantizada.</p>
                </div>
            </div>
        </footer>
    );
}
