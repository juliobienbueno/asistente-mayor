import React from 'react';

export default function SeccionTestimonios() {
    const listaTestimonios = [
        { nombre: "Clara Mendoza", edad: 72, texto: "Excelente servicio. Me enseñó a hacer videollamadas con mis nietos con mucha paciencia. Muy recomendado.", icono: "👵" },
        { nombre: "Juan Carlos Soto", edad: 68, texto: "Mi computador estaba muy lento y no podía leer las noticias. Lo dejó como nuevo y me cobró solo al terminar.", icono: "👴" }
    ];

    return (
        <section className="w-full space-y-6 animate-fadeIn">
            <div className="text-center space-y-2">
                <h2 className="text-3xl md:text-4xl font-black text-yellow-400">Lo que dicen de nosotros</h2>
                <p className="text-sm text-gray-400 font-bold">Experiencias reales de personas que confiaron en Asistente Mayor</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {listaTestimonios.map((t, idx) => (
                    <div key={idx} className="p-6 bg-[#181d24] rounded-2xl border border-gray-800 shadow-xl space-y-3">
                        <div className="flex items-center gap-3">
                            <span className="text-3xl">{t.icono}</span>
                            <div>
                                <h4 className="text-lg font-black text-white leading-none">{t.nombre}</h4>
                                <span className="text-xs font-bold text-gray-500">{t.edad} años</span>
                            </div>
                        </div>
                        <p className="text-gray-300 font-medium italic text-base leading-relaxed">
                            "{t.texto}"
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}