import { Delete } from 'lucide-react';

export default function NumberPad({ onNumberInput, onClearCell, disabled }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="w-full max-w-[460px] mx-auto mt-4">
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
        {numbers.map((num) => (
          <button
            key={num}
            type="button"
            disabled={disabled}
            onClick={() => onNumberInput(num)}
            className="h-11 sm:h-12 rounded-lg bg-white border border-slate-200 shadow-sm text-lg font-semibold text-slate-800 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 active:scale-95 transition disabled:opacity-50 disabled:pointer-events-none"
          >
            {num}
          </button>
        ))}
