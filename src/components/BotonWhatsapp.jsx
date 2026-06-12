import React from 'react';

export default function BotonWhatsapp() {
    return (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 group">
            <a
                href="https://wa.me/56912345678"
                target="_blank"
                rel="noreferrer"
                className="bg-electrico text-white w-14 h-14 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center border border-white/40 cursor-pointer"
                aria-label="Hablar directamente por WhatsApp"
            >
                {/* Icono centrado */}
                <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M12.004 2c-5.51 0-9.996 4.486-9.996 9.998 0 1.763.459 3.479 1.33 5l-1.338 4.891 5.012-1.314c1.455.793 3.09 1.213 4.757 1.214.003 0 .004 0 .006 0 5.51 0 10-4.488 10-10C22.004 6.486 17.514 2 12.004 2zm5.91 14.24c-.244.687-1.22 1.253-1.682 1.315-.461.062-.904.316-2.923-.483-2.582-1.022-4.21-3.64-4.34-3.811-.128-.172-1.042-1.385-1.042-2.643 0-1.257.656-1.874.89-2.122.233-.248.51-.31.68-.31.17 0 .34.002.488.01.15.008.353-.057.553.424.204.49.697 1.7.757 1.823.061.124.101.268.019.432-.082.166-.123.27-.245.413-.122.144-.257.32-.367.43-.122.12-.25.252-.108.496.143.243.633 1.04 1.357 1.684.93.827 1.713 1.082 1.956 1.203.244.12.387.102.53-.064.143-.166.612-.712.775-.956.164-.244.327-.204.55-.122.224.081 1.417.667 1.66.79.244.12.406.182.467.287.061.103.061.597-.183 1.284z" />
                </svg>
            </a>

            {/* Label flotante mejor posicionado */}
            <span className="bg-electrico text-white font-black px-3 py-1.5 rounded-xl text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md border border-white/10 select-none">
                Hablar por WhatsApp
            </span>
        </div>
    );
}