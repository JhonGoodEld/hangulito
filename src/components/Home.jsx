    import { useState, useEffect } from "react";
    import Modulo0 from "./Modulo0";
    import Modulo1 from "./Modulo1";
    import Modulo2 from "./Modulo2";
    import Modulo3 from "./Modulo3";
    import Modulo4 from "./Modulo4";
    import Modulo5 from "./Modulo5";
    import Modulo6 from "./Modulo6";
    import Modulo7 from "./Modulo7";
    import Modulo8 from "./Modulo8";

    const INFO_MODULOS = [
    { id: 0, titulo: "Tutorial", sub: "Configura el teclado hangul", emoji: "⌨️", color: "bg-teal-100" },
    { id: 1, titulo: "Vocales básicas", sub: "아 야 어 여 오 요 우 유 으 이", emoji: "모", color: "bg-purple-100" },
    { id: 2, titulo: "Consonantes", sub: "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ...", emoji: "자", color: "bg-red-100" },
    { id: 3, titulo: "Consonantes dobles", sub: "ㄲ ㄸ ㅃ ㅆ ㅉ", emoji: "쌍", color: "bg-amber-100" },
    { id: 4, titulo: "Bloques silábicos", sub: "cómo se construye una sílaba", emoji: "블", color: "bg-blue-100" },
    { id: 5, titulo: "Diptongos", sub: "vocales compuestas 이중모음", emoji: "이", color: "bg-pink-100" },
    { id: 6, titulo: "Batchim 받침", sub: "la consonante final del bloque", emoji: "받", color: "bg-gray-100" },
    { id: 7, titulo: "Práctica combinada", sub: "reconocimiento de sílabas", emoji: "연", color: "bg-teal-100" },
    { id: 8, titulo: "Fonetizador libre", sub: "escribe en hangul, suena en español", emoji: "🎮", color: "bg-amber-100" },
    ];

    const getEstado = (id, completados) => {
    if (completados.includes(id)) return "hecho";
    // El módulo 0 siempre está disponible
    // Cada módulo se desbloquea cuando el anterior está completado
    if (id === 0) return "activo";
    if (id === 1) return "activo";
    if (id === 8) return completados.includes(7) ? "especial" : "bloqueado";
    if (completados.includes(id - 1)) return "activo";
    return "bloqueado";
    };

    const badgeEstilo = {
    hecho:    "bg-teal-100 text-teal-700",
    activo:   "bg-purple-100 text-purple-700",
    bloqueado:"bg-gray-100 text-gray-400",
    especial: "bg-amber-100 text-amber-700",
    };

    const badgeTexto = {
    hecho:    "hecho ✓",
    activo:   "en curso",
    bloqueado:"🔒",
    especial: "¡desbloqueado! 🎉",
    };

    export default function Home() {
    const [pantalla, setPantalla] = useState("home");

    // Cargamos progreso guardado
    const [completados, setCompletados] = useState(() => {
        try {
        const guardado = localStorage.getItem("hangulito_progreso");
        return guardado ? JSON.parse(guardado) : [];
        } catch {
        return [];
        }
    });

    // Guardamos progreso cada vez que cambia
    useEffect(() => {
        localStorage.setItem("hangulito_progreso", JSON.stringify(completados));
    }, [completados]);

    const completarModulo = (id) => {
        setCompletados(prev => {
        if (prev.includes(id)) return prev;
        return [...prev, id];
        });
    };

    const moduloActivo = INFO_MODULOS.find(m => {
        const estado = getEstado(m.id, completados);
        return estado === "activo";
    });

    const navegarModulo = (id, estado) => {
        if (estado === "bloqueado") return;
        setPantalla(`modulo${id}`);
    };

    const progreso = completados.filter(id => id !== 0).length;

    // Renderizado de módulos
    if (pantalla === "modulo0") return <Modulo0 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(0); setPantalla("home"); }} />;
    if (pantalla === "modulo1") return <Modulo1 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(1); setPantalla("home"); }} />;
    if (pantalla === "modulo2") return <Modulo2 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(2); setPantalla("home"); }} />;
    if (pantalla === "modulo3") return <Modulo3 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(3); setPantalla("home"); }} />;
    if (pantalla === "modulo4") return <Modulo4 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(4); setPantalla("home"); }} />;
    if (pantalla === "modulo5") return <Modulo5 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(5); setPantalla("home"); }} />;
    if (pantalla === "modulo6") return <Modulo6 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(6); setPantalla("home"); }} />;
    if (pantalla === "modulo7") return <Modulo7 onVolver={() => setPantalla("home")} onCompletado={() => { completarModulo(7); setPantalla("home"); }} />;
    if (pantalla === "modulo8") return <Modulo8 onVolver={() => setPantalla("home")} />;

    return (
        <div className="max-w-sm mx-auto px-4 py-6 font-sans">

        {/* Header */}
        <div className="text-center mb-6">
            <h1 className="text-3xl font-semibold text-gray-800">
            한<span className="text-purple-600">글</span>ito
            </h1>
            <p className="text-sm text-gray-400 mt-1">aprende a leer y escribir hangul, punto.</p>
        </div>

        {/* Barra de progreso */}
        <div className="mb-6">
            <p className="text-xs text-gray-400 mb-1">Tu progreso · {progreso} de 7 módulos</p>
            <div className="w-full bg-gray-100 rounded-full h-2">
            <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(progreso / 7) * 100}%` }}
            />
            </div>
        </div>

        {/* Lista de módulos */}
        <div className="flex flex-col gap-3">
            {INFO_MODULOS.map((m) => {
            const estado = getEstado(m.id, completados);
            return (
                <div
                key={m.id}
                onClick={() => navegarModulo(m.id, estado)}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-all bg-white
                    ${estado === "activo"    ? "border-purple-400 border-2 cursor-pointer hover:bg-purple-50" : ""}
                    ${estado === "hecho"     ? "border-teal-400 cursor-pointer hover:bg-teal-50" : ""}
                    ${estado === "bloqueado" ? "border-gray-200 opacity-50 cursor-default" : ""}
                    ${estado === "especial"  ? "border-amber-400 border-2 cursor-pointer hover:bg-amber-50" : ""}
                `}
                >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${m.color} flex-shrink-0`}>
                    {m.emoji}
                </div>
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Módulo {m.id} · {m.titulo}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{m.sub}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 ${badgeEstilo[estado]}`}>
                    {badgeTexto[estado]}
                </span>
                </div>
            );
            })}
        </div>

        {/* Botón continuar */}
        {moduloActivo && (
            <button
            onClick={() => setPantalla(`modulo${moduloActivo.id}`)}
            className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-2xl transition-colors"
            >
            continuar módulo {moduloActivo.id} ↗
            </button>
        )}

        {/* Si completó todo */}
        {completados.length >= 8 && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
            <p className="text-amber-700 font-medium text-sm">🏆 ¡Completaste todo el curso! ¡Eres un tigre del hangul! 🐯</p>
            </div>
        )}

        </div>
    );
    }