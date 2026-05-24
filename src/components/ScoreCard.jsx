function ScoreCard({ label, score, mark, isActive }) {
    const markColor = mark === "X" ? "text-blue-500" : "text-orange-500";
    const activeBorder = isActive ? "ring-2 ring-slate-300" : "";

    return (
        <div
            className={`flex-1 flex flex-col items-center py-3 px-4 bg-slate-100 rounded-xl transition-all duration-200 ${activeBorder}`}
        >
            <span className="text-xs uppercase tracking-widest text-slate-400 mb-1 font-medium">
                {label}
            </span>
            <span className={`text-3xl font-bold ${mark ? markColor : "text-slate-500"}`}>
                {score}
            </span>
        </div>
    );
}

export default ScoreCard;
