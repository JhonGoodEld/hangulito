    import { useState } from "react";

    const baseDatos = [
    { hangul: "아몰", suena: "amor", coreanoReal: "사랑", nota: "❤️ amor romántico" },
    { hangul: "노", suena: "no", coreanoReal: "아니요", nota: "forma formal de decir no" },
    { hangul: "마마", suena: "mamá", coreanoReal: "엄마", nota: "mamá en coreano informal" },
    { hangul: "파파", suena: "papá", coreanoReal: "아빠", nota: "papá en coreano informal" },
    { hangul: "시", suena: "sí", coreanoReal: "네", nota: "forma formal de decir sí" },
    { hangul: "바나나", suena: "banana", coreanoReal: "바나나", nota: "¡esta ya es igual! 🍌" },
    { hangul: "버스", suena: "bus", coreanoReal: "버스", nota: "¡préstamo del español/inglés! 🚌" },
    { hangul: "소파", suena: "sofá", coreanoReal: "소파", nota: "¡también es igual! 🛋️" },
    { hangul: "코파", suena: "copa", coreanoReal: "잔", nota: "vaso o copa en coreano" },
    { hangul: "라고", suena: "lago", coreanoReal: "호수", nota: "lago en coreano" },
    { hangul: "마르", suena: "mar", coreanoReal: "바다", nota: "el mar en coreano 🌊" },
    { hangul: "카마", suena: "cama", coreanoReal: "침대", nota: "cama en coreano" },
    { hangul: "루나", suena: "luna", coreanoReal: "달", nota: "la luna en coreano 🌙" },
    { hangul: "로사", suena: "rosa", coreanoReal: "장미", nota: "rosa en coreano 🌹" },
    { hangul: "솔", suena: "sol", coreanoReal: "태양", nota: "el sol en coreano ☀️" },
    { hangul: "피아노", suena: "piano", coreanoReal: "피아노", nota: "¡es igual en coreano! 🎹" },
    { hangul: "카페", suena: "café", coreanoReal: "카페", nota: "¡también es igual! ☕" },
    ];

    const hablar = (texto) => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "ko-KR";
    u.rate = 0.85;
    speechSynthesis.speak(u);
    };

    const buscarMatch = (texto) => {
    const limpio = texto.trim();
    return baseDatos.find(
        (entry) => entry.hangul === limpio
    ) || null;
    };

    const domiFrases = {
    bienvenida: "¡Bienvenido al Fonetizador! Escribe en hangul y yo te digo si suena a algo en español 🐯",
    escribiendo: "Escribe en hangul y presiona buscar... 🐯",
    noencontrado: "Hmm, no encuentro una palabra en español que suene igual... ¡prueba otra! 🐯",
    encontrado: (hangul, suena) => `¡Oye! '${hangul}' suena como '${suena}' en español 🐯`,
    };

    export default function Modulo8({ onVolver,onCompletado }) {
    const [input, setInput] = useState("");
    const [resultado, setResultado] = useState(null);
    const [domiMsg, setDomiMsg] = useState(domiFrases.bienvenida);
    const [historial, setHistorial] = useState([]);
    const [buscado, setBuscado] = useState(false);

    const buscar = () => {
        if (!input.trim()) return;
        const match = buscarMatch(input);
        setBuscado(true);
        if (match) {
        setResultado(match);
        setDomiMsg(domiFrases.encontrado(match.hangul, match.suena));
        setHistorial(h => [match, ...h.filter(i => i.hangul !== match.hangul)].slice(0, 5));
        } else {
        setResultado(null);
        setDomiMsg(domiFrases.noencontrado);
        }
    };

    const limpiar = () => {
        setInput("");
        setResultado(null);
        setBuscado(false);
        setDomiMsg(domiFrases.escribiendo);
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
            <h1 className="text-base font-semibold text-gray-800">🎮 Fonetizador libre</h1>
            <p className="text-xs text-gray-400">escribe en hangul, suena en español</p>
            </div>
            <span className="text-2xl">🐯</span>
        </div>

        {/* Domi */}
        <div className="flex items-end gap-3 mb-5">
            <div className="text-4xl">🐯</div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-2 text-sm text-gray-700 max-w-xs">
            {domiMsg}
            </div>
        </div>

        {/* Input */}
        <div className="bg-white border-2 border-purple-200 rounded-3xl p-4 mb-4 focus-within:border-purple-500 transition-colors">
            <p className="text-xs text-gray-400 mb-2">escribe en hangul:</p>
            <div className="flex items-center gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => {
                setInput(e.target.value);
                setBuscado(false);
                setResultado(null);
                setDomiMsg(domiFrases.escribiendo);
                }}
                onKeyDown={(e) => e.key === "Enter" && buscar()}
                placeholder="예) 아몰"
                className="flex-1 text-3xl text-gray-800 outline-none bg-transparent placeholder-gray-200"
            />
            {input && (
                <button
                onClick={limpiar}
                className="text-gray-300 hover:text-gray-500 text-xl"
                >
                ✕
                </button>
            )}
            </div>
        </div>

        {/* Botón buscar */}
        <button
            onClick={buscar}
            disabled={!input.trim()}
            className={`w-full py-3 rounded-2xl font-medium transition-colors mb-5 ${input.trim() ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-100 text-gray-300 cursor-default"}`}
        >
            🔍 buscar sonido
        </button>

        {/* Resultado */}
        {buscado && (
            <>
            {resultado ? (
                <div className="bg-white border-2 border-amber-300 rounded-3xl p-5 mb-4">

                {/* Match fonético */}
                <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="text-center">
                    <div className="text-5xl font-light text-gray-800 mb-1">{resultado.hangul}</div>
                    <div className="text-xs text-gray-400">escribiste</div>
                    </div>
                    <div className="text-2xl text-amber-400">≈</div>
                    <div className="text-center">
                    <div className="text-3xl font-medium text-amber-600 mb-1">"{resultado.suena}"</div>
                    <div className="text-xs text-gray-400">suena como</div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-400 mb-2 text-center">
                    pero <span className="font-medium">"{resultado.suena}"</span> en coreano de verdad se dice:
                    </p>
                    <button
                    onClick={() => hablar(resultado.coreanoReal)}
                    className="w-full bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-2xl py-4 flex flex-col items-center gap-1 transition-colors"
                    >
                    <span className="text-5xl text-purple-700">{resultado.coreanoReal}</span>
                    <span className="text-xs text-purple-400">🔊 toca para escuchar</span>
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-2">{resultado.nota}</p>
                </div>
                </div>
            ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-3xl p-5 mb-4 text-center">
                <div className="text-4xl mb-3">🤔</div>
                <p className="text-sm text-gray-500 mb-1">No encontré un sonido parecido en español</p>
                <p className="text-xs text-gray-400">¡Sigue explorando! Prueba con otras palabras</p>
                </div>
            )}
            </>
        )}

        {/* Historial */}
        {historial.length > 0 && (
            <div className="mt-2">
            <p className="text-xs text-gray-400 mb-2">búsquedas recientes:</p>
            <div className="flex flex-wrap gap-2">
                {historial.map((item, i) => (
                <button
                    key={i}
                    onClick={() => {
                    setInput(item.hangul);
                    setResultado(item);
                    setBuscado(true);
                    setDomiMsg(domiFrases.encontrado(item.hangul, item.suena));
                    }}
                    className="bg-gray-100 hover:bg-purple-50 text-gray-600 text-sm px-3 py-1.5 rounded-full transition-colors"
                >
                    {item.hangul}
                </button>
                ))}
            </div>
            </div>
        )}

        {/* Pista */}
        <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-3">
            <p className="text-xs text-amber-700 font-medium mb-1">💡 Pista para empezar:</p>
            <p className="text-xs text-amber-600">Prueba escribir <span className="font-bold">아몰</span> — suena más cerca de lo que crees 😄</p>
        </div>

        </div>
    );
    }