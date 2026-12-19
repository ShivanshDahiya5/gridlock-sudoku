import {
  Play,
  Square,
  Lightbulb,
  RotateCcw,
  Trash2,
  PlusCircle,
} from 'lucide-react';

export default function ControlsPanel({
  difficulty,
  onDifficultyChange,
  onNewGame,
  onResetBoard,
  onClearAll,
  onHint,
  onAutoSolve,
  onStopVisualize,
  isVisualizing,
  visualizeEnabled,
  onToggleVisualize,
  speed,
  onSpeedChange,
  isSolved,
}) {
  const difficulties = ['easy', 'medium', 'hard'];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Difficulty
        </label>
        <div className="grid grid-cols-3 gap-2">
          {difficulties.map((level) => (
            <button
              key={level}
              type="button"
              disabled={isVisualizing}
              onClick={() => onDifficultyChange(level)}
              className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition ${difficulty === level
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                } disabled:opacity-50`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          disabled={isVisualizing}
          onClick={onNewGame}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition disabled:opacity-50"
        >
          <PlusCircle className="w-4 h-4" />
          New
        </button>
        <button
          type="button"
          disabled={isVisualizing}
          onClick={onResetBoard}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition disabled:opacity-50"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
        <button
          type="button"
          disabled={isVisualizing}
          onClick={onClearAll}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-red-50 hover:text-red-600 transition disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
          Clear All
        </button>
      </div>

      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={isVisualizing || isSolved}
            onClick={onHint}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-sm font-semibold hover:bg-amber-100 transition disabled:opacity-50"
          >
            <Lightbulb className="w-4 h-4" />
            Hint
          </button>

          {isVisualizing ? (
            <button
              type="button"
              onClick={onStopVisualize}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition"
            >
              <Square className="w-4 h-4" />
              Stop
            </button>
          ) : (
            <button
              type="button"
              disabled={isSolved}
              onClick={onAutoSolve}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
            >
              <Play className="w-4 h-4" />
              Auto-Solve
            </button>
          )}
        </div>

        <div className="bg-slate-50 rounded-lg p-3 space-y-2.5 border border-slate-200/70">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm font-medium text-slate-700">
              Visualize Solving
            </span>
            <input
              type="checkbox"
              checked={visualizeEnabled}
              disabled={isVisualizing}
              onChange={(e) => onToggleVisualize(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </label>

          {visualizeEnabled && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Speed</span>
                <span>{speed}ms delay</span>
              </div>
              <input
                type="range"
                min="5"
                max="150"
                step="5"
                value={speed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}