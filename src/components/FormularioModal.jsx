import React, { useState } from 'react';

export default function FormularioModal({ abierto, alCerrar }) {
    const [enviando, setEnviando] = useState(false);
    const [enviado, setEnviado] = useState(false);

    if (!abierto) return null;

    const manejarEnvio = (e) => {
        e.preventDefault();
        setEnviando(true);

        // Simulación de envío directo (EmailJS / Formspree ready)
        setTimeout(() => {
            setEnviando(false);
            setEnviado(true);
            setTimeout(() => {
                setEnviado(false);
                alCerrar();
            }, 2000); // Se cierra solo después de mostrar el éxito
        }, 1200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            {/* Caja del Formulario Rectangular Estilo Mockup */}
            <div className="bg-[#181d24] border border-gray-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 relative">

                {/* Botón X para cerrar arriba a la derecha */}
                <button
                    onClick={alCerrar}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white text-xl cursor-pointer font-bold"
                >
                    ✕
                </button>

                {enviado ? (
                    <div className="text-center py-6 space-y-2">
                        <span className="text-4xl">✨</span>
                        <p className="text-xl font-black text-neon">¡Mensaje Enviado!</p>
                        <p className="text-xs text-gray-400 font-bold">Nos pondremos en contacto contigo pronto.</p>
                    </div>
                ) : (
                    <>
                        <div className="border-b border-gray-800 pb-2">
                            <h4 className="text-xl font-black text-white">Solicitud por Correo</h4>
                            <p className="text-xs text-gray-400 font-bold mt-0.5">Lave los campos para enviar tu mensaje directo</p>
                        </div>

                        <form onSubmit={manejarEnvio} className="space-y-4">
                            {/* CAMPO OBLIGATORIO: Email */}
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
                                    Tu Correo Electrónico <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="ejemplo@correo.com"
                                    className="w-full bg-[#222933] border border-gray-700 focus:border-electrico text-white font-bold rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-colors"
                                />
                            </div>

                            {/* Mensaje */}
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1">
                                    ¿En qué te podemos ayudar?
                                </label>
                                <textarea
                                    rows="3"
                                    required
                                    placeholder="Cuéntanos brevemente qué problema tiene tu computador o celular..."
                                    className="w-full bg-[#222933] border border-gray-700 focus:border-electrico text-white font-bold rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-colors resize-none"
                                ></textarea>
                            </div>

                            {/* Botón de envío */}
                            <button
                                type="submit"
                                disabled={enviando}
                                className="w-full bg-electrico hover:bg-blue-600 text-white font-black py-2.5 rounded-xl transition-all shadow-md uppercase tracking-widest text-xs cursor-pointer"
                            >
                                {enviando ? 'Enviando...' : '📩 Enviar Mensaje'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}