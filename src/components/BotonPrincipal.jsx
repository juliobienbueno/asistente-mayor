import React from 'react';

export default function BotonPrincipal({ onClick }) {
    return (
        <div className="w-full flex justify-center px-6 md:px-12 pt-2">
            <button
                onClick={onClick}
                className="w-full max-w-4xl py-6 px-8 bg-neon text-pizarra text-2xl md:text-3xl font-black rounded-2xl shadow-[0_10px_25px_rgba(16,185,129,0.2)] hover:brightness-105 active:scale-[0.99] transition-all border-2 border-white cursor-pointer tracking-wide uppercase text-center"
            >
                Contacto / Pedir Ayuda
            </button>
        </div>
    );
}