    import { useState } from "react";

    const lecciones = [
    {
        tipo: "explicacion",
        titulo: "¿Cómo funciona una sílaba en hangul?",
        contenido: "En hangul cada sílaba se escribe dentro de un bloque cuadrado. Siempre tiene al menos una consonante inicial y una vocal.",
        ejemplo: "가",
        descomposicion: ["ㄱ", "+", "아", "=", "가"],
        rom: "g + a = ga",
    },
    {
        tipo: "explicacion",
        titulo: "Estructura vertical",
        contenido: "Cuando la vocal tiene trazo vertical (ㅏㅓㅣ...) la consonante va a la izquierda y la vocal a la derecha.",
        ejemplo: "나",
        descomposicion: ["ㄴ", "+", "ㅏ", "=", "나"],
        rom: "n + a = na",
    },
    {
        tipo: "explicacion",
        titulo: "Estructura horizontal",
        contenido: "Cuando la vocal tiene trazo horizontal (ㅗㅜㅡ...) la consonante va arriba y la vocal abajo.",
        ejemplo: "모",
        descomposicion: ["ㅁ", "+", "ㅗ", "=", "모"],
        rom: "m + o = mo",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Cuál es la consonante inicial de 바?",
        respuestas: [
        { char: "ㅂ", rom: "b", correcta: true },
        { char: "ㅅ", rom: "s", correcta: false },
        { char: "ㄴ", rom: "n", correcta: false },
        { char: "ㄱ", rom: "g", correcta: false },
        ],
        feedback: "¡Correcto! 바 = ㅂ + ㅏ = ba",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Qué vocal contiene la sílaba 두?",
        respuestas: [
        { char: "ㅏ", rom: "a", correcta: false },
        { char: "ㅗ", rom: "o", correcta: false },
        { char: "ㅜ", rom: "u", correcta: true },
        { char: "ㅣ", rom: "i", correcta: false },
        ],
        feedback: "¡Así es! 두 = ㄷ + ㅜ = du",
    },
    {
        tipo: "pregunta",
        pregunta: "¿Cuál de estos bloques se forma con ㅅ + ㅣ?",
        respuestas: [
        { char: "수", rom: "su", correcta: false },
        { char: "시", rom: "si", correcta: true },
        { char: "사", rom: "sa", correcta: false },
        { char: "소", rom: "so", correcta: false },
        ],
        feedback: "¡Perfecto! ㅅ + ㅣ = 시 (si)",
    },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const domiFrases = {
    explicacion: "¡Este es el secreto del hangul! Entiende esto y todo lo demás encaja. 🐯",
    correct:     "¡Exacto! ¡Ya estás pensando en hangul! 🐯🎉",
    wrong:       "¡Casi! Recuerda: consonante + vocal = bloque 💪",
    fin:         "¡Ya sabes construir sílabas! ¡Eso es enorme! 🐯🔥",
    };

    export default function Modulo4({ onVolver, onCompletado }) {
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

        {/* Topbar */}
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

        {/* Domi */}
        <div className="flex items-end gap-3 mb-5">
            <div className="text-4xl">🐯</div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2 text-sm text-gray-700 max-w-xs">
            {domiMsg}
            </div>
        </div>

        {!completado ? (
            <>
            {leccion.tipo === "explicacion" ? (
                /* Tarjeta explicación */
                <div className="bg-white border border-gray-200 rounded-3xl p-6 mb-5">
                <h2 className="text-base font-semibold text-gray-800 mb-2">{leccion.titulo}</h2>
                <p className="text-sm text-gray-500 mb-5">{leccion.contenido}</p>

                {/* Bloque grande */}
                <div className="flex flex-col items-center mb-4">
                    <button
                    onClick={() => hablar(leccion.ejemplo)}
                    className="text-8xl mb-2 hover:scale-110 transition-transform"
                    >
                    {leccion.ejemplo}
                    </button>
                    <span className="text-xs text-gray-400">toca para escuchar</span>
                </div>

                {/* Descomposición */}
                <div className="flex items-center justify-center gap-2 bg-purple-50 rounded-2xl py-3 px-4">
                    {leccion.descomposicion.map((parte, i) => (
                    <span
                        key={i}
                        className={`text-2xl ${parte === "+" || parte === "=" ? "text-gray-300" : "text-purple-700 font-semibold"}`}
                    >
                        {parte}
                    </span>
                    ))}
                </div>
                <p className="text-center text-xs text-gray-400 mt-2">{leccion.rom}</p>
                </div>
            ) : (
                /* Tarjeta pregunta */
                <>
                <div className="bg-white border border-gray-200 rounded-3xl p-6 text-center mb-5">
                    <p className="text-sm font-medium text-gray-700 mb-4">{leccion.pregunta}</p>
                    <div className="grid grid-cols-2 gap-3">
                    {leccion.respuestas.map((op, i) => {
                        let estilo = "border-gray-200 hover:border-purple-400 hover:bg-purple-50";
                        if (seleccion !== null) {
                        if (op.correcta) estilo = "border-teal-400 bg-teal-50";
                        else if (!op.correcta && seleccion === false && leccion.respuestas[i] === leccion.respuestas.find(r => !r.correcta && seleccion !== null)) estilo = "border-red-400 bg-red-50";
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
                    {seleccion ? `✓ ${leccion.feedback}` : `✗ Inténtalo de nuevo — recuerda la estructura`}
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
            <p className="text-gray-400 text-sm mb-8">Ya sabes cómo se construyen los bloques silábicos</p>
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