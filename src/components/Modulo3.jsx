    import { useState } from "react";

    const dobles = [
    { char: "ㄲ", rom: "kk", pista: "como 'k' pero más tensa y fuerte, sin aire" },
    { char: "ㄸ", rom: "tt", pista: "como 't' pero más tensa y fuerte, sin aire" },
    { char: "ㅃ", rom: "pp", pista: "como 'p' pero más tensa y fuerte, sin aire" },
    { char: "ㅆ", rom: "ss", pista: "como 's' pero más tensa y sibilante" },
    { char: "ㅉ", rom: "jj", pista: "como 'j' pero más tensa, casi 'ch' fuerte" },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const domiFrases = {
    idle:    "¡Estas son las consonantes tensas! Suenan más fuertes y sin aire. 🐯",
    correct: "¡Perfecto! Oído de tigre 🐯🎉",
    wrong:   "¡Casi! Son solo 5, tú puedes 💪",
    fin:     "¡Consonantes dobles dominadas! ¡Eres una fiera! 🐯🔥",
    };

    export default function Modulo3({ onVolver, onCompletado }) {
    const [indice, setIndice] = useState(0);
    const [seleccion, setSeleccion] = useState(null);
    const [domiMsg, setDomiMsg] = useState(domiFrases.idle);
    const [completado, setCompletado] = useState(false);

    const consonante = dobles[indice];

    const generarOpciones = (idx) => {
        const correcta = dobles[idx];
        const otras = dobles
        .filter((_, i) => i !== idx)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
        return [...otras, correcta].sort(() => Math.random() - 0.5);
    };

    const [opciones, setOpciones] = useState(() => generarOpciones(0));

    const elegir = (char) => {
        if (seleccion) return;
        setSeleccion(char);
        setDomiMsg(char === consonante.char ? domiFrases.correct : domiFrases.wrong);
    };

    const siguiente = () => {
        if (indice + 1 >= dobles.length) {
        setCompletado(true);
        setDomiMsg(domiFrases.fin);
        return;
        }
        const nuevoIndice = indice + 1;
        setIndice(nuevoIndice);
        setOpciones(generarOpciones(nuevoIndice));
        setSeleccion(null);
        setDomiMsg(domiFrases.idle);
    };

    const progreso = (indice / dobles.length) * 100;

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
            <span className="text-xs text-gray-400">{indice}/{dobles.length}</span>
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
                <div className="text-8xl mb-3">{consonante.char}</div>
                <div className="text-purple-600 font-semibold text-lg mb-1">{consonante.rom}</div>
                <div className="text-gray-400 text-sm mb-4">{consonante.pista}</div>
                <button
                onClick={() => hablar(consonante.char)}
                className="bg-purple-100 text-purple-700 text-sm font-medium px-5 py-2 rounded-full hover:bg-purple-200 transition-colors"
                >
                🔊 escuchar
                </button>
            </div>

            <p className="text-sm font-medium text-gray-700 mb-3">
                ¿Cuál de estas es la consonante tensa <span className="text-purple-600 text-lg">{consonante.char}</span>?
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
                {opciones.map((op) => {
                let estilo = "border-gray-200 hover:border-purple-400 hover:bg-purple-50";
                if (seleccion) {
                    if (op.char === consonante.char) estilo = "border-teal-400 bg-teal-50";
                    else if (op.char === seleccion) estilo = "border-red-400 bg-red-50";
                    else estilo = "border-gray-200 opacity-40";
                }
                return (
                    <button
                    key={op.char}
                    onClick={() => elegir(op.char)}
                    className={`border-2 rounded-2xl py-4 flex flex-col items-center gap-1 transition-all ${estilo}`}
                    >
                    <span className="text-3xl">{op.char}</span>
                    <span className="text-xs text-gray-400">{op.rom}</span>
                    </button>
                );
                })}
            </div>

            {seleccion && (
                <div className={`rounded-2xl px-4 py-3 text-sm font-medium mb-4 ${seleccion === consonante.char ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>
                {seleccion === consonante.char
                    ? `✓ ¡Correcto! ${consonante.char} se pronuncia "${consonante.rom}"`
                    : `✗ Era ${consonante.char} (${consonante.rom}) — ¡la próxima!`}
                </div>
            )}

            <button
                onClick={siguiente}
                disabled={!seleccion}
                className={`w-full py-3 rounded-2xl font-medium transition-colors ${seleccion ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
            >
                {indice + 1 >= dobles.length ? "finalizar módulo ✓" : "siguiente →"}
            </button>
            </>
        ) : (
            <div className="text-center mt-8">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">¡Módulo completado!</h2>
            <p className="text-gray-400 text-sm mb-8">Ya conoces las 5 consonantes tensas del hangul</p>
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