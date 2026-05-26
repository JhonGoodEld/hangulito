    import { useState } from "react";

    const ejercicios = [
    {
        tipo: "lectura",
        pregunta: "¿Cómo se pronuncia esta sílaba?",
        char: "한",
        respuestas: [
        { texto: "han", correcta: true },
        { texto: "man", correcta: false },
        { texto: "ban", correcta: false },
        { texto: "san", correcta: false },
        ],
        feedback: "✓ ¡Correcto! 한 = ㅎ + ㅏ + ㄴ = han. ¡Es parte de 한국 (Corea)!",
    },
    {
        tipo: "lectura",
        pregunta: "¿Cómo se pronuncia esta sílaba?",
        char: "국",
        respuestas: [
        { texto: "gum", correcta: false },
        { texto: "guk", correcta: true },
        { texto: "gun", correcta: false },
        { texto: "kuk", correcta: false },
        ],
        feedback: "✓ ¡Así es! 국 = ㄱ + ㅜ + ㄱ = guk. ¡Junto con 한 forma 한국!",
    },
    {
        tipo: "construccion",
        pregunta: "¿Qué sílaba forman ㅅ + ㅏ + ㄹ?",
        char: "살",
        respuestas: [
        { char: "살", rom: "sal", correcta: true },
        { char: "사", rom: "sa", correcta: false },
        { char: "솔", rom: "sol", correcta: false },
        { char: "설", rom: "seol", correcta: false },
        ],
        feedback: "✓ ¡Perfecto! ㅅ + ㅏ + ㄹ = 살 (sal/carne)",
    },
    {
        tipo: "lectura",
        pregunta: "¿Cómo se pronuncia esta palabra?",
        char: "사랑",
        respuestas: [
        { texto: "sarong", correcta: false },
        { texto: "sarang", correcta: true },
        { texto: "salang", correcta: false },
        { texto: "narang", correcta: false },
        ],
        feedback: "✓ ¡Sí! 사랑 = sarang = ¡amor en coreano! ❤️",
    },
    {
        tipo: "construccion",
        pregunta: "¿Qué sílaba forman ㅁ + ㅜ + ㄹ?",
        char: "물",
        respuestas: [
        { char: "말", rom: "mal", correcta: false },
        { char: "물", rom: "mul", correcta: true },
        { char: "멀", rom: "meol", correcta: false },
        { char: "몰", rom: "mol", correcta: false },
        ],
        feedback: "✓ ¡Exacto! ㅁ + ㅜ + ㄹ = 물 (agua) 💧",
    },
    {
        tipo: "lectura",
        pregunta: "¿Cómo se pronuncia esta palabra?",
        char: "김치",
        respuestas: [
        { texto: "gimshi", correcta: false },
        { texto: "kimchi", correcta: true },
        { texto: "gimchi", correcta: false },
        { texto: "kimshi", correcta: false },
        ],
        feedback: "✓ ¡Correcto! 김치 = kimchi — ¡ya lo conocías! 🥬",
    },
    {
        tipo: "construccion",
        pregunta: "¿Qué palabra forman las sílabas 안 + 녕?",
        char: "안녕",
        respuestas: [
        { char: "안녕", rom: "annyeong", correcta: true },
        { char: "한녕", rom: "hannyeong", correcta: false },
        { char: "안냥", rom: "annyang", correcta: false },
        { char: "언녕", rom: "eonnyeong", correcta: false },
        ],
        feedback: "✓ ¡Sí! 안녕 = annyeong = ¡hola en coreano! 👋",
    },
    {
        tipo: "lectura",
        pregunta: "¿Cómo se pronuncia esta palabra?",
        char: "바다",
        respuestas: [
        { texto: "pada", correcta: false },
        { texto: "mada", correcta: false },
        { texto: "bada", correcta: true },
        { texto: "daba", correcta: false },
        ],
        feedback: "✓ ¡Perfecto! 바다 = bada = mar 🌊",
    },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const domiFrases = {
    idle:    "¡Es hora de poner a prueba todo lo que aprendiste! 🐯",
    correct: "¡Imparable! ¡Ya piensas en hangul! 🐯🎉",
    wrong:   "¡No te rindas! Repasa los módulos anteriores 💪",
    fin:     "¡COMPLETASTE TODOS LOS MÓDULOS! ¡Eres una leyenda! 🐯🏆",
    };

    export default function Modulo7({ onVolver, onCompletado }) {
    const [indice, setIndice] = useState(0);
    const [seleccion, setSeleccion] = useState(null);
    const [domiMsg, setDomiMsg] = useState(domiFrases.idle);
    const [completado, setCompletado] = useState(false);
    const [aciertos, setAciertos] = useState(0);

    const ejercicio = ejercicios[indice];
    const progreso = (indice / ejercicios.length) * 100;

    const elegir = (correcta) => {
        if (seleccion !== null) return;
        setSeleccion(correcta);
        if (correcta) setAciertos(a => a + 1);
        setDomiMsg(correcta ? domiFrases.correct : domiFrases.wrong);
    };

    const siguiente = () => {
        if (indice + 1 >= ejercicios.length) {
        setCompletado(true);
        setDomiMsg(domiFrases.fin);
        return;
        }
        const nuevo = indice + 1;
        setIndice(nuevo);
        setSeleccion(null);
        setDomiMsg(domiFrases.idle);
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
            <span className="text-xs text-gray-400">{indice}/{ejercicios.length}</span>
        </div>

        <div className="flex items-end gap-3 mb-5">
            <div className="text-4xl">🐯</div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2 text-sm text-gray-700 max-w-xs">
            {domiMsg}
            </div>
        </div>

        {!completado ? (
            <>
            <div className="bg-white border border-gray-200 rounded-3xl p-6 text-center mb-5">
                <button
                onClick={() => hablar(ejercicio.char)}
                className="text-7xl mb-3 hover:scale-110 transition-transform block mx-auto"
                >
                {ejercicio.char}
                </button>
                <span className="text-xs text-gray-400">toca para escuchar</span>
                <p className="text-sm font-medium text-gray-700 mt-4">{ejercicio.pregunta}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
                {ejercicio.respuestas.map((op, i) => {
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
                    <span className="text-xl font-medium text-gray-700">
                        {op.texto || op.char}
                    </span>
                    {op.rom && <span className="text-xs text-gray-400">{op.rom}</span>}
                    </button>
                );
                })}
            </div>

            {seleccion !== null && (
                <div className={`rounded-2xl px-4 py-3 text-sm font-medium mb-4 ${seleccion ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>
                {seleccion ? ejercicio.feedback : "✗ Casi — ¡escúchalo de nuevo e inténtalo!"}
                </div>
            )}

            <button
                onClick={siguiente}
                disabled={seleccion === null}
                className={`w-full py-3 rounded-2xl font-medium transition-colors ${seleccion !== null ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
            >
                {indice + 1 >= ejercicios.length ? "finalizar módulo ✓" : "siguiente →"}
            </button>
            </>
        ) : (
            <div className="text-center mt-6">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">¡Práctica completada!</h2>
            <p className="text-gray-400 text-sm mb-2">Acertaste {aciertos} de {ejercicios.length} ejercicios</p>
            <div className="bg-purple-50 rounded-2xl p-4 mb-6 mt-4">
                <p className="text-purple-700 font-medium text-sm">
                {aciertos >= 6
                    ? "¡Rendimiento excelente! Estás listo para el Fonetizador 🐯🔥"
                    : "¡Buen intento! Repasa los módulos anteriores y vuelve 💪"}
                </p>
            </div>
            <button
                onClick={onCompletado}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-3 rounded-2xl transition-colors mb-3"
            >
                🎮 desbloquear Fonetizador
            </button>
            <button
                onClick={onCompletado}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium py-3 rounded-2xl transition-colors"
            >
                volver al inicio 🏠
            </button>
            </div>
        )}
        </div>
    );
    }