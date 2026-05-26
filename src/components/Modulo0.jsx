    import { useState } from "react";

    const pasosWindows = [
    {
        titulo: "Abre Configuración",
        descripcion: "Presiona las teclas Windows + I al mismo tiempo para abrir Configuración.",
        emoji: "⚙️",
        detalle: "También puedes hacer clic en el menú Inicio y buscar 'Configuración'",
    },
    {
        titulo: "Ve a Hora e idioma",
        descripcion: "En el menú lateral izquierdo busca y haz clic en 'Hora e idioma'.",
        emoji: "🌐",
        detalle: "Luego haz clic en 'Idioma y región'",
    },
    {
        titulo: "Agrega un idioma",
        descripcion: "Haz clic en el botón 'Agregar un idioma' y busca 'Coreano' o '한국어'.",
        emoji: "➕",
        detalle: "Selecciónalo y haz clic en Siguiente — no necesitas descargar paquete de voz",
    },
    {
        titulo: "Instala el idioma",
        descripcion: "Haz clic en 'Instalar' y espera unos segundos a que se descargue.",
        emoji: "⬇️",
        detalle: "Windows instalará el teclado automáticamente",
    },
    {
        titulo: "Cambia de teclado",
        descripcion: "En la barra de tareas verás 'ESP' — haz clic ahí y selecciona '한국어'.",
        emoji: "⌨️",
        detalle: "También puedes usar Windows + Espacio para cambiar rápidamente entre teclados",
    },
    ];

    const pasosAndroid = [
    {
        titulo: "Abre Ajustes",
        descripcion: "Ve a la aplicación de Ajustes de tu teléfono Android.",
        emoji: "⚙️",
        detalle: "También puedes deslizar desde arriba y tocar el ícono de engranaje",
    },
    {
        titulo: "Busca 'Administrar teclados'",
        descripcion: "Ve a Administración general → Idioma y entrada → Teclado en pantalla.",
        emoji: "⌨️",
        detalle: "En algunos Android puede estar en Ajustes → Sistema → Idioma e introducción de texto",
    },
    {
        titulo: "Selecciona tu teclado",
        descripcion: "Toca 'Gboard' (o el teclado que uses) y luego 'Idiomas'.",
        emoji: "🌐",
        detalle: "Gboard es el teclado de Google, el más común en Android",
    },
    {
        titulo: "Agrega Coreano",
        descripcion: "Toca 'Agregar teclado', busca 'Coreano' y selecciona '2-Set Korean'.",
        emoji: "➕",
        detalle: "'2-Set Korean' es el diseño estándar y el más usado en Corea",
    },
    {
        titulo: "Cambia de teclado",
        descripcion: "Al escribir, mantén presionado el ícono del globo 🌐 o espacio para cambiar al teclado coreano.",
        emoji: "🔄",
        detalle: "¡Ya puedes escribir en hangul desde tu Android!",
    },
    ];

    const domiFrases = {
    bienvenida: "¡Hola! Soy Domi 🐯 Voy a ayudarte a configurar el teclado coreano. ¡Es más fácil de lo que parece!",
    dispositivo: "¿Qué dispositivo vas a usar para escribir en hangul? 🐯",
    instrucciones: "¡Sigue estos pasos con calma! Si te pierdes, vuelve atrás 🐯",
    prueba: "¡Casi listo! Ahora vamos a comprobar que tu teclado funciona 🐯🎉",
    exito: "¡PERFECTO! ¡Tu teclado coreano está listo! ¡Ahora sí a aprender hangul! 🐯🔥",
    };

    export default function Modulo0({ onVolver, onCompletado }) {
    const [paso, setPaso] = useState("bienvenida"); // bienvenida | dispositivo | instrucciones | prueba | exito
    const [dispositivo, setDispositivo] = useState(null);
    const [indice, setIndice] = useState(0);
    const [domiMsg, setDomiMsg] = useState(domiFrases.bienvenida);
    const [inputPrueba, setInputPrueba] = useState("");

    const pasos = dispositivo === "windows" ? pasosWindows : pasosAndroid;
    const pasoActual = pasos[indice];
    const progreso = (indice / pasos.length) * 100;

    const elegirDispositivo = (tipo) => {
        setDispositivo(tipo);
        setPaso("instrucciones");
        setDomiMsg(domiFrases.instrucciones);
        setIndice(0);
    };

    const siguiente = () => {
        if (indice + 1 >= pasos.length) {
        setPaso("prueba");
        setDomiMsg(domiFrases.prueba);
        } else {
        setIndice(indice + 1);
        }
    };

    const anterior = () => {
        if (indice === 0) {
        setPaso("dispositivo");
        setDomiMsg(domiFrases.dispositivo);
        } else {
        setIndice(indice - 1);
        }
    };

    const verificarPrueba = () => {
        if (inputPrueba.trim() === "안녕") {
        setPaso("exito");
        setDomiMsg(domiFrases.exito);
        }
    };

    return (
        <div className="max-w-sm mx-auto px-4 py-6 font-sans">

        {/* Topbar */}
        <div className="flex items-center gap-3 mb-4">
            <button
            onClick={onVolver}
            className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50"
            >
            ←
            </button>
            <div className="flex-1">
            <h1 className="text-base font-semibold text-gray-800">⌨️ Tutorial — teclado coreano</h1>
            <p className="text-xs text-gray-400">módulo 0 · skippeable</p>
            </div>
            <button
            onClick={onVolver}
            className="text-xs text-gray-400 hover:text-gray-600 underline"
            >
            saltar
            </button>
        </div>

        {/* Domi */}
        <div className="flex items-end gap-3 mb-5">
            <div className="text-4xl">🐯</div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2 text-sm text-gray-700 max-w-xs">
            {domiMsg}
            </div>
        </div>

        {/* PANTALLA: Bienvenida */}
        {paso === "bienvenida" && (
            <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-5 text-center">
            <div className="text-6xl mb-4">⌨️</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Configura tu teclado hangul</h2>
            <p className="text-sm text-gray-500 mb-4">
                Para el módulo 8 necesitarás escribir en hangul directamente. Este tutorial te guía paso a paso — ¡solo toma 2 minutos!
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 mb-4">
                <p className="text-xs text-amber-700">
                💡 Si ya tienes el teclado coreano instalado, puedes saltarte este tutorial con el botón de arriba.
                </p>
            </div>
            <button
                onClick={() => { setPaso("dispositivo"); setDomiMsg(domiFrases.dispositivo); }}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-2xl transition-colors"
            >
                comenzar tutorial ↗
            </button>
            </div>
        )}

        {/* PANTALLA: Elegir dispositivo */}
        {paso === "dispositivo" && (
            <div className="mb-5">
            <p className="text-sm font-medium text-gray-700 mb-4 text-center">
                ¿Desde qué dispositivo vas a practicar?
            </p>
            <div className="flex flex-col gap-3">
                <button
                onClick={() => elegirDispositivo("windows")}
                className="bg-white border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 rounded-3xl p-5 flex items-center gap-4 transition-all"
                >
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">🪟</div>
                <div className="text-left">
                    <p className="text-sm font-medium text-gray-800">Windows 11</p>
                    <p className="text-xs text-gray-400">PC o laptop con Windows</p>
                </div>
                </button>
                <button
                onClick={() => elegirDispositivo("android")}
                className="bg-white border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 rounded-3xl p-5 flex items-center gap-4 transition-all"
                >
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">🤖</div>
                <div className="text-left">
                    <p className="text-sm font-medium text-gray-800">Android</p>
                    <p className="text-xs text-gray-400">smartphone o tablet Android</p>
                </div>
                </button>
            </div>
            </div>
        )}

        {/* PANTALLA: Instrucciones paso a paso */}
        {paso === "instrucciones" && (
            <>
            {/* Barra de progreso */}
            <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{dispositivo === "windows" ? "🪟 Windows 11" : "🤖 Android"}</span>
                <span>paso {indice + 1} de {pasos.length}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progreso}%` }}
                />
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-4">
                <div className="text-5xl text-center mb-4">{pasoActual.emoji}</div>
                <h2 className="text-base font-semibold text-gray-800 mb-2 text-center">
                {indice + 1}. {pasoActual.titulo}
                </h2>
                <p className="text-sm text-gray-600 mb-4 text-center">{pasoActual.descripcion}</p>
                <div className="bg-gray-50 rounded-2xl p-3">
                <p className="text-xs text-gray-400">💡 {pasoActual.detalle}</p>
                </div>
            </div>

            <div className="flex gap-3">
                <button
                onClick={anterior}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-2xl transition-colors"
                >
                ← atrás
                </button>
                <button
                onClick={siguiente}
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-2xl transition-colors"
                >
                {indice + 1 >= pasos.length ? "¡listo! →" : "siguiente →"}
                </button>
            </div>
            </>
        )}

        {/* PANTALLA: Prueba */}
        {paso === "prueba" && (
            <div className="mb-5">
            <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-4 text-center">
                <div className="text-5xl mb-4">✍️</div>
                <h2 className="text-base font-semibold text-gray-800 mb-2">¡Hora de probar!</h2>
                <p className="text-sm text-gray-500 mb-4">
                Cambia al teclado coreano y escribe <span className="text-purple-600 font-bold text-lg">안녕</span> en el campo de abajo.
                </p>
                <p className="text-lg text-black-800 mb-4">
                primera silaba 안 = ㅇ + ㅏ + ㄴ segunda silaba 녕 = ㄴ + ㅕ + ㅇ
                </p>
                <input
                type="text"
                value={inputPrueba}
                onChange={(e) => setInputPrueba(e.target.value)}
                placeholder="escribe aquí en hangul..."
                className="w-full text-center text-3xl border-2 border-gray-200 focus:border-purple-400 rounded-2xl py-4 outline-none transition-colors"
                />
                {inputPrueba && inputPrueba !== "안녕" && (
                <p className="text-xs text-amber-600 mt-2">
                    Hmm, casi... asegúrate de tener el teclado coreano activo 🐯
                </p>
                )}
            </div>
            <button
                onClick={verificarPrueba}
                disabled={!inputPrueba.trim()}
                className={`w-full py-3 rounded-2xl font-medium transition-colors ${inputPrueba.trim() ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
            >
                verificar ✓
            </button>
            </div>
        )}

        {/* PANTALLA: Éxito */}
        {paso === "exito" && (
            <div className="text-center mt-4">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">¡Teclado listo!</h2>
            <p className="text-gray-400 text-sm mb-2">Escribiste 안녕 perfectamente</p>
            <p className="text-purple-600 font-medium mb-6">안녕 = annyeong = ¡hola! 👋</p>
            <button
                onClick={onCompletado}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-2xl transition-colors mb-3"
            >
                comenzar a aprender hangul ↗
            </button>
            <button
                onClick={onVolver}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-2xl transition-colors"
            >
                volver al inicio 🏠
            </button>
            </div>
        )}

        </div>
    );
    }