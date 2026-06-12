import React, { useState } from 'react';
import BotonPrincipal from './components/BotonPrincipal';
import SeccionServicios from './components/SeccionServicios';
import BotonWhatsapp from './components/BotonWhatsapp';
import SeccionTestimonios from './components/SeccionTestimonios'; // Nueva sección

function App() {
  const [estaEscuchando, setEstaEscuchando] = useState(false);
  const [comandoEscuchado, setComandoEscuchado] = useState('');
  const [vistaActual, setVistaActual] = useState('inicio'); // 'inicio' o 'testimonios'

  // Enlace directo de WhatsApp con mensaje automatizado para evitarles escribir
  const manejarAccionPrincipal = () => {
    const telefono = "56912345678"; // Reemplaza con tu número real
    const mensaje = encodeURIComponent("Hola Asistente Mayor, necesito ayuda con mi tecnología.");
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#222933] text-white font-sans antialiased w-full flex flex-col justify-between">

      <div className="flex-1 flex flex-col">
        {/* HEADER: Color oscuro base (#181d24) */}
        <header className="w-full border-b border-gray-950 bg-[#181d24] relative z-10 shadow-md flex justify-center">
          <div className="w-full max-w-6xl px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">

            {/* LOGO */}
            <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setVistaActual('inicio')}>
              <span className="text-3xl md:text-4xl select-none" role="img" aria-label="Elefante Asistente">
                🐘
              </span>
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white leading-none">
                  Asistente Mayor
                </h1>
              </div>
            </div>

            {/* MICROFONO */}
            <button
              onClick={() => setEstaEscuchando(!estaEscuchando)}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl border transition-all duration-200 cursor-pointer ${estaEscuchando
                ? 'bg-neon/10 border-neon text-neon shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'bg-gray-800/60 border-gray-700/50 hover:bg-gray-800/90 text-gray-300'
                }`}
            >
              <span className="text-sm">{estaEscuchando ? '🟢' : '🎙️'}</span>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Voz</span>
                <span className="text-xs font-bold mt-0.5">
                  {estaEscuchando ? 'Escuchando...' : 'Apagado'}
                </span>
              </div>
            </button>

            {/* NAV DE NAVEGACIÓN ENTRE PÁGINAS */}
            <nav className="flex items-center gap-6 text-base md:text-lg font-black text-electrico shrink-0">
              <button onClick={() => setVistaActual('inicio')} className={`hover:underline cursor-pointer ${vistaActual === 'inicio' ? 'text-white underline' : ''}`}>
                Inicio
              </button>
              <span onClick={() => { setVistaActual('inicio'); setTimeout(() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:underline cursor-pointer">
                Servicios
              </span>
              <span onClick={() => { setVistaActual('inicio'); setTimeout(() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:underline cursor-pointer">
                Contacto
              </span>
              <button onClick={() => setVistaActual('testimonios')} className={`text-yellow-400 hover:underline cursor-pointer ${vistaActual === 'testimonios' ? 'underline text-yellow-300' : ''}`}>
                Testimonios
              </button>
            </nav>

          </div>
        </header>

        {/* CUERPO PRINCIPAL */}
        <main className="w-full flex-1 py-8 px-4 md:px-6 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]">
          <div className="max-w-4xl mx-auto space-y-6">

            {vistaActual === 'inicio' ? (
              <>
                {/* Botón de Ayuda - Ahora dispara directo la acción optimizada */}
                <BotonPrincipal onClick={manejarAccionPrincipal} />

                {/* Bloques de Información (Servicios y Formulario) */}
                <SeccionServicios />
              </>
            ) : (
              <SeccionTestimonios />
            )}

          </div>
        </main>
      </div>

      {/* BURBUJA FLOTANTE */}
      <BotonWhatsapp />
    </div>
  );
}

export default App;