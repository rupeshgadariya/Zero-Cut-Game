function Cell({ value, index, onClick, isWinning, isLocked, currentTurn }) {
    const base =
        "relative flex items-center justify-center w-24 h-24 rounded-2xl border transition-all duration-150 cursor-pointer select-none text-5xl font-bold";
    const idle =
        "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:scale-105 active:scale-95";
    const winning = "bg-emerald-50 border-emerald-300 scale-105";
    const locked = "cursor-not-allowed";
    const filled = "cursor-default";

    const xColor = "text-blue-500";
    const oColor = "text-orange-500";
    const winColor = "text-emerald-600";

    let markColor = value === "X" ? xColor : oColor;
    if (isWinning) markColor = winColor;

    return (
        <button
            className={`${base} ${isWinning ? winning : !value && !isLocked ? idle : ""} ${isLocked ? locked : ""} ${value ? filled : ""}`}
            onClick={() => onClick(index)}
            aria-label={value ? `${value} at cell ${index + 1}` : `Empty cell ${index + 1}`}
        >
            {!value && !isLocked && (
                <span
                    className={`absolute inset-0 flex items-center justify-center text-5xl font-bold opacity-0 group-hover:opacity-10 pointer-events-none ${currentTurn === "X" ? "text-blue-400" : "text-orange-400"}`}
                >
                    {currentTurn}
                </span>
            )}

            {value && (
                <span
                    className={`${markColor} transition-all duration-200 animate-pop`}
                    style={{ display: "inline-block" }}
                >
                    {value}
                </span>
            )}
        </button>
    );
}

export default Cell;
