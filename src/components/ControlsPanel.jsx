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
