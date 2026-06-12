import React, { useState } from 'react';
import FormularioModal from './FormularioModal'; // Importamos el nuevo componente modal

export default function SeccionServicios() {
    const [modalAbierto, setModalAbierto] = useState(false);

    return (
        <section className="w-full space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">

                {/* TARJETA SERVICIOS */}
                <div id="servicios" className="p-6 bg-[#181d24] rounded-2xl border border-gray-800 shadow-xl space-y-4">
                    <h3 className="text-2xl font-black text-electrico pb-2 border-b border-gray-700/40">
                        Servicios
                    </h3>
                    <ul className="space-y-3 text-xl font-bold text-gray-200">
                        <li className="flex items-center gap-3">💻 Aprende a usar Aplicaciones</li>
                        <li className="flex items-center gap-3">🔍 Diagnóstico de PC</li>
                        <li className="flex items-center gap-3 text-yellow-400">🎨 Formateos</li>
                    </ul>
                </div>

                {/* TARJETA CONTACTO: Volvió a su formato original y limpio */}
                <div id="contacto" className="p-6 bg-[#181d24] rounded-2xl border border-gray-800 shadow-xl space-y-4">
                    <h3 className="text-2xl font-black text-electrico pb-2 border-b border-gray-700/40">
                        Contacto
                    </h3>
                    <ul className="space-y-4 text-xl font-bold text-gray-200">
                        <li>
                            {/* Botón interactivo de Gmail */}
                            <button
                                onClick={() => setModalAbierto(true)}
                                className="hover:text-electrico transition-colors flex items-center gap-3 w-full text-left cursor-pointer"
                            >
                                📩 Gmail <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-md font-normal">Formulario rápido</span>
                            </button>
                        </li>
                        <li><a href="tel:+56912345678" className="hover:text-electrico transition-colors flex items-center gap-3">📞 Llamar</a></li>
                        <li><a href="https://wa.me/56912345678" className="hover:text-neon transition-colors flex items-center gap-3">🟢 WhatsApp</a></li>
                    </ul>
                </div>

            </div>

            {/* Sello Lateral Derecho */}
            <div className="w-full flex justify-end pt-2">
                <div className="bg-[#181d24] border border-gray-800 px-5 py-2 rounded-xl shadow-md inline-block">
                    <p className="text-sm font-black text-white tracking-widest uppercase flex items-center gap-2">
                        🛡️ Pago al solucionar
                    </p>
                </div>
            </div>

            {/* RENDERIZADO DEL MODAL EMERGENTE */}
            <FormularioModal abierto={modalAbierto} alCerrar={() => setModalAbierto(false)} />
        </section>
    );
}