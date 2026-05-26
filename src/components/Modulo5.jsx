    import { useState } from "react";

    const diptongos = [
    { char: "애", rom: "ae", pista: "como la 'e' en perro, boca más abierta" },
    { char: "에", rom: "e", pista: "como la 'e' en mesa" },
    { char: "얘", rom: "yae", pista: "como 'ye' pero más abierta" },
    { char: "예", rom: "ye", pista: "como 'ye' en ayer" },
    { char: "와", rom: "wa", pista: "como 'wa' en agua" },
    { char: "왜", rom: "wae", pista: "como 'we' en wey" },
    { char: "외", rom: "oe", pista: "similar a 'we', labios redondeados" },
    { char: "워", rom: "wo", pista: "como 'wo' rápido" },
    { char: "웨", rom: "we", pista: "como 'we' en inglés" },
    { char: "위", rom: "wi", pista: "como 'wi' en wifi" },
    { char: "의", rom: "ui", pista: "empieza en 'u' y desliza a 'i'" },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const domiFrases = {
    idle:    "¡Los diptongos son vocales combinadas! Escúchalos con atención 🐯",
    correct: "¡Oído absoluto! 🐯🎉",
    wrong:   "¡Casi! Son sonidos parecidos, escúchalo de nuevo 🔊",
    fin:     "¡11 diptongos dominados! ¡Ya casi eres experto! 🐯🔥",
    };

    export default function Modulo5({ onVolver, onCompletado }) {
    const [indice, setIndice] = useState(0);
    const [seleccion, setSeleccion] = useState(null);
    const [domiMsg, setDomiMsg] = useState(domiFrases.idle);
    const [completado, setCompletado] = useState(false);

    const diptongo = diptongos[indice];

    const generarOpciones = (idx) => {
        const correcta = diptongos[idx];
        const otras = diptongos
        .filter((_, i) => i !== idx)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
        return [...otras, correcta].sort(() => Math.random() - 0.5);
    };

    const [opciones, setOpciones] = useState(() => generarOpciones(0));

    const elegir = (char) => {
        if (seleccion) return;
        setSeleccion(char);
        setDomiMsg(char === diptongo.char ? domiFrases.correct : domiFrases.wrong);
    };

    const siguiente = () => {
        if (indice + 1 >= diptongos.length) {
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

    const progreso = (indice / diptongos.length) * 100;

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
            <span className="text-xs text-gray-400">{indice}/{diptongos.length}</span>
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
                <div className="text-8xl mb-3">{diptongo.char}</div>
                <div className="text-purple-600 font-semibold text-lg mb-1">{diptongo.rom}</div>
                <div className="text-gray-400 text-sm mb-4">{diptongo.pista}</div>
                <button
                onClick={() => hablar(diptongo.char)}
                className="bg-purple-100 text-purple-700 text-sm font-medium px-5 py-2 rounded-full hover:bg-purple-200 transition-colors"
                >
                🔊 escuchar
                </button>
            </div>

            <p className="text-sm font-medium text-gray-700 mb-3">
                ¿Cuál de estos es el diptongo <span className="text-purple-600 text-lg">{diptongo.char}</span>?
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
                {opciones.map((op) => {
                let estilo = "border-gray-200 hover:border-purple-400 hover:bg-purple-50";
                if (seleccion) {
                    if (op.char === diptongo.char) estilo = "border-teal-400 bg-teal-50";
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
                <div className={`rounded-2xl px-4 py-3 text-sm font-medium mb-4 ${seleccion === diptongo.char ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-700"}`}>
                {seleccion === diptongo.char
                    ? `✓ ¡Correcto! ${diptongo.char} se pronuncia "${diptongo.rom}"`
                    : `✗ Era ${diptongo.char} (${diptongo.rom}) — ¡escúchalo de nuevo!`}
                </div>
            )}

            <button
                onClick={siguiente}
                disabled={!seleccion}
                className={`w-full py-3 rounded-2xl font-medium transition-colors ${seleccion ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
            >
                {indice + 1 >= diptongos.length ? "finalizar módulo ✓" : "siguiente →"}
            </button>
            </>
        ) : (
            <div className="text-center mt-8">
            <div className="text-6xl mb-4">🎊</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">¡Módulo completado!</h2>
            <p className="text-gray-400 text-sm mb-8">Ya conoces los 11 diptongos del hangul</p>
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