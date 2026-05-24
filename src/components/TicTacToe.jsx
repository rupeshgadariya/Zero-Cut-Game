import { useCallback, useState } from "react";
import Cell from "./Cell";
import ScoreCard from "./ScoreCard";
import { checkResult } from "../utils/game";

export default function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState("X");
    const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });
    const [result, setResult] = useState(null);

    const handleClick = useCallback(
        (i) => {
            if (result || board[i]) return;

            const next = board.slice();
            next[i] = turn;
            const res = checkResult(next);

            setBoard(next);

            if (res) {
                setResult(res);
                setScores((s) => ({
                    ...s,
                    [res.winner ?? "D"]: s[res.winner ?? "D"] + 1,
                }));
            } else {
                setTurn(turn === "X" ? "O" : "X");
            }
        },
        [board, turn, result]
    );

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setTurn("X");
        setResult(null);
    };

    const resetAll = () => {
        resetGame();
        setScores({ X: 0, O: 0, D: 0 });
    };

    const winningCells = result?.line ?? [];
    const gameOver = !!result;

    let statusText = "";
    let statusColor = "text-slate-500";
    let dotColor = "";

    if (result?.draw) {
        statusText = "It's a draw!";
        statusColor = "text-amber-500";
        dotColor = "bg-amber-400";
    } else if (result?.winner) {
        statusText = `${result.winner} wins! 🎉`;
        statusColor = "text-emerald-600";
        dotColor = "bg-emerald-400";
    } else {
        statusText = `${turn}'s turn`;
        statusColor = turn === "X" ? "text-blue-500" : "text-orange-500";
        dotColor = turn === "X" ? "bg-blue-400" : "bg-orange-400";
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400 font-medium mb-1">
                        Tic · Tac · Toe
                    </p>
                    <h1
                        className="text-3xl font-bold text-slate-800"
                        style={{ fontFamily: "'Georgia', serif" }}
                    >
                        Two Player Game
                    </h1>
                </div>

                <div className={`flex items-center gap-2 text-sm font-semibold transition-all duration-200 ${statusColor}`}>
                    <span className={`w-2 h-2 rounded-full ${dotColor} inline-block`} />
                    <span>{statusText}</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    {board.map((cell, i) => (
                        <Cell
                            key={i}
                            value={cell}
                            index={i}
                            onClick={handleClick}
                            isWinning={winningCells.includes(i)}
                            isLocked={gameOver && !cell}
                            currentTurn={turn}
                        />
                    ))}
                </div>

                <div className="flex gap-2 w-full">
                    <ScoreCard label="Player X" score={scores.X} mark="X" isActive={!gameOver && turn === "X"} />
                    <ScoreCard label="Draws" score={scores.D} mark={null} isActive={false} />
                    <ScoreCard label="Player O" score={scores.O} mark="O" isActive={!gameOver && turn === "O"} />
                </div>

                <div className="flex gap-3 w-full">
                    <button
                        onClick={resetGame}
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-medium hover:bg-slate-100 hover:border-slate-300 active:scale-95 transition-all duration-150"
                    >
                        New Game
                    </button>
                    <button
                        onClick={resetAll}
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-400 text-sm font-medium hover:bg-red-50 hover:border-red-200 hover:text-red-500 active:scale-95 transition-all duration-150"
                    >
                        Reset Scores
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes pop {
          0%   { transform: scale(0.3); opacity: 0; }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop { animation: pop 0.2s cubic-bezier(.34,1.56,.64,1) both; }
      `}</style>
        </div>
    );
}
