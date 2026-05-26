    import { useState } from "react";

    const lecciones = [
    {
        tipo: "explicacion",
        titulo: "¿Qué es el Batchim? 받침",
        contenido: "El Batchim es una consonante que se coloca DEBAJO del bloque silábico. No todas las sílabas lo tienen, pero cuando aparece cambia el sonido final.",
        ejemplo: "밥",
        descomposicion: ["ㅂ", "+", "ㅏ", "+", "ㅂ", "=", "밥"],
        rom: "b + a + p = bap (arroz)",
    },
    {
        tipo: "explicacion",
        titulo: "Sílaba sin Batchim vs con Batchim",
        contenido: "Fíjate en la diferencia: 바 no tiene Batchim, pero 박 sí. La consonante final se 'cierra' debajo del bloque.",
        ejemplo: "박",
        descomposicion: ["ㅂ", "+", "ㅏ", "+", "ㄱ", "=", "박"],
        rom: "b + a + k = bak",
    },
    {
        tipo: "explicacion",
        titulo: "Los 7 sonidos Batchim",
        contenido: "Aunque muchas consonantes pueden ser Batchim, todas se reducen a solo 7 sonidos finales: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ",
        ejemplo: "강",
        descomposicion: ["ㄱ", "+", "ㅏ", "+", "ㅇ", "=", "강"],
        rom: "g + a + ng = gang (río)",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Cuál de estas sílabas tiene Batchim?",
        respuestas: [
        { char: "가", rom: "ga", correcta: false },
        { char: "나", rom: "na", correcta: false },
        { char: "산", rom: "san", correcta: true },
        { char: "도", rom: "do", correcta: false },
        ],
        feedback: "✓ ¡Correcto! 산 tiene el Batchim ㄴ al final — significa 'montaña'",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Cuál es el Batchim de la sílaba 밥?",
        respuestas: [
        { char: "ㄱ", rom: "k", correcta: false },
        { char: "ㄴ", rom: "n", correcta: false },
        { char: "ㅂ", rom: "p", correcta: true },
        { char: "ㅅ", rom: "s", correcta: false },
        ],
        feedback: "✓ ¡Exacto! 밥 = ㅂ + ㅏ + ㅂ — el Batchim es ㅂ (suena 'p')",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Qué sílaba se forma con ㅎ + ㅏ + ㄴ?",
        respuestas: [
        { char: "하", rom: "ha", correcta: false },
        { char: "한", rom: "han", correcta: true },
        { char: "함", rom: "ham", correcta: false },
        { char: "할", rom: "hal", correcta: false },
        ],
        feedback: "✓ ¡Perfecto! ㅎ + ㅏ + ㄴ = 한 — parte de 한국 (Corea)",
    },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const domiFrases = {
    explicacion: "¡El Batchim es lo que hace al hangul tan único! Pon atención 🐯",
    correct:     "¡Lo pillaste! ¡Eres un tigre del hangul! 🐯🎉",
    wrong:       "¡Casi! Fíjate en la parte de abajo del bloque 💪",
    fin:         "¡Ya dominas el Batchim! ¡Eso es enorme! 🐯🔥",
    };

    export default function Modulo6({ onVolver, onCompletado }) {
    const [indice, setIndice] = useState(0);
    const [seleccion, setSeleccion] = useState(null);
    const [domiMsg, setDomiMsg] = useState(domiFrases.explicacion);
    const [completado, setCompletado] = useState(false);

    const leccion = lecciones[indice];
    const progreso = (indice / lecciones.length) * 100;

    const elegir = (correcta) => {
        if (seleccion !== null) return;
        setSeleccion(correcta);
        setDomiMsg(correcta ? domiFrases.correct : domiFrases.wrong);
    };

    const siguiente = () => {
        if (indice + 1 >= lecciones.length) {
        setCompletado(true);
        setDomiMsg(domiFrases.fin);
        return;
        }
        const nuevo = indice + 1;
        setIndice(nuevo);
        setSeleccion(null);
        setDomiMsg(lecciones[nuevo].tipo === "explicacion" ? domiFrases.explicacion : domiFrases.explicacion);
    };

    return (
        <div className="max-w-sm mx-auto px-4 py-6 font-sans">

        <div className="flex items-center gap-3 mb-4">
            <button
            onClick={onVolver}
            className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50"
            >
            ←
            </button>
            <div className="flex-1 bg-gray-100 rounded-full h-2">
            <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progreso}%` }}
            />
            </div>
            <span className="text-xs text-gray-400">{indice}/{lecciones.length}</span>
        </div>

        <div className="flex items-end gap-3 mb-5">
            <div className="text-4xl">🐯</div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2 text-sm text-gray-700 max-w-xs">
            {domiMsg}
            </div>
        </div>

        {!completado ? (
            <>
            {leccion.tipo === "explicacion" ? (
                <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-5">
                <h2 className="text-base font-semibold text-gray-800 mb-2">{leccion.titulo}</h2>
                <p className="text-sm text-gray-500 mb-5">{leccion.contenido}</p>
                <div className="flex flex-col items-center mb-4">
                    <button
                    onClick={() => hablar(leccion.ejemplo)}
                    className="text-8xl mb-2 hover:scale-110 transition-transform"
                    >
                    {leccion.ejemplo}
                    </button>
                    <span className="text-xs text-gray-400">toca para escuchar</span>
                </div>
                <div className="flex items-center justify-center gap-2 bg-purple-50 rounded-2xl py-3 px-4 flex-wrap">
                    {leccion.descomposicion.map((parte, i) => (
                    <span
                        key={i}
                        className={`text-xl ${parte === "+" || parte === "=" ? "text-gray-300" : "text-purple-700 font-semibold"}`}
                    >
                        {parte}
                    </span>
                    ))}
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">{leccion.rom}</p>
                </div>
            ) : (
                <>
                <div className="bg-white border border-gray-200 rounded-3xl p-6 text-center mb-5">
                    <p className="text-sm font-medium text-gray-700 mb-4">{leccion.pregunta}</p>
                    <div className="grid grid-cols-2 gap-3">
                    {leccion.respuestas.map((op, i) => {
                        let estilo = "border-gray-200 hover:border-purple-400 hover:bg-purple-50";
                        if (seleccion !== null) {
                        if (op.correcta) estilo = "border-teal-400 bg-teal-50";
                        else estilo = "border-gray-200 opacity-40";
                        }
                        return (
                        <button
                            key={i}
                            onClick={() => elegir(op.correcta)}
                            className={`border-2 rounded-2xl py-4 flex flex-col items-center gap-1 transition-all ${estilo}`}
                        >
                            <span className="text-3xl">{op.char}</span>
                            <span className="text-xs text-gray-400">{op.rom}</span>
                        </button>
                        );
                    })}
                    </div>
                </div>

                {seleccion !== null && (
                    <div className={`rounded-2xl px-4 py-3 text-sm font-medium mb-4 ${seleccion ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>
                    {seleccion ? leccion.feedback : "✗ Inténtalo de nuevo — fíjate en la consonante de abajo"}
                    </div>
                )}
                </>
            )}

            <button
                onClick={siguiente}
                disabled={leccion.tipo === "pregunta" && seleccion === null}
                className={`w-full py-3 rounded-2xl font-medium transition-colors ${leccion.tipo === "explicacion" || seleccion !== null ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
            >
                {indice + 1 >= lecciones.length ? "finalizar módulo ✓" : "siguiente →"}
            </button>
            </>
        ) : (
            <div className="text-center mt-8">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">¡Módulo completado!</h2>
            <p className="text-gray-400 text-sm mb-8">Ya dominas el concepto del Batchim 받침</p>
            <button
                onClick={onCompletado}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-2xl transition-colors"
            >
                volver al inicio 🏠
            </button>
            </div>
        )}
        </div>
    );
    }