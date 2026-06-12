import React from 'react';

export default function MicrofonoControl({ estaEscuchando, setEstaEscuchando, comandoEscuchado }) {
    return (
        <div className="w-full flex justify-center py-2">
            <div className="bg-gray-800/80 border border-gray-700 p-4 rounded-2xl flex flex-col items-center space-y-2 max-w-xs w-full text-center shadow-md">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Voz / Escucha</span>

                <button
                    onClick={() => setEstaEscuchando(!estaEscuchando)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all transform active:scale-95 cursor-pointer ${estaEscuchando
                            ? 'bg-neon text-pizarra shadow-[0_0_15px_#10b981] animate-pulse'
                            : 'bg-gray-700 text-electrico hover:bg-gray-600'
                        }`}
                    aria-label={estaEscuchando ? "Apagar micrófono" : "Encender micrófono"}
                >
                    <span className="text-2xl select-none">🎙️</span>
                </button>

                <p className="text-xs font-extrabold text-gray-300">
                    {estaEscuchando ? '🟢 [?] Escuchando...' : '⚪ [?] Micrófono Apagado'}
                </p>
                <p className="text-[10px] text-gray-500">Presiona el botón pequeño para hablar</p>

                {comandoEscuchado && (
                    <div className="mt-1 p-1.5 bg-pizarra rounded-lg border border-gray-700 w-full">
                        <p className="text-[11px] text-yellow-400 font-bold truncate">"{comandoEscuchado}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}