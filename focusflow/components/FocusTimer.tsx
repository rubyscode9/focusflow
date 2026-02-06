'use client';

import { useState, useEffect } from 'react';

interface FocusTimerProps {
  onComplete: () => void;
}

const PRESETS = [
  { label: 'Quick', minutes: 15 },
  { label: 'Focus', minutes: 25 },
  { label: 'Deep', minutes: 45 },
];

export default function FocusTimer({ onComplete }: FocusTimerProps) {
  const [selectedMinutes, setSelectedMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isRunning || isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onComplete();
          return selectedMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isPaused, selectedMinutes, onComplete]);

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(selectedMinutes * 60);
  };

  const handlePresetChange = (minutes: number) => {
    setSelectedMinutes(minutes);
    setTimeLeft(minutes * 60);
    setIsRunning(false);
    setIsPaused(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((selectedMinutes * 60 - timeLeft) / (selectedMinutes * 60)) * 100;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex gap-2 mb-4">
        {PRESETS.map((preset) => (
          <button
            key={preset.minutes}
            onClick={() => handlePresetChange(preset.minutes)}
            className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all ${
              selectedMinutes === preset.minutes
                ? 'bg-cyan-500 text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="relative h-3 bg-white/10 rounded-full overflow-hidden mb-6">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="text-center mb-6">
        <div className="text-6xl font-bold tabular-nums text-white">
          {formatTime(timeLeft)}
        </div>
        <p className="text-gray-400 mt-2">
          {isRunning && !isPaused
            ? 'Stay focused!'
            : isPaused
            ? 'Timer paused. Ready?'
            : 'Ready to focus?'}
        </p>
      </div>

      <div className="flex gap-3 justify-center">
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="px-8 py-3 bg-green-500 text-white font-semibold rounded-xl hover:scale-105 active:scale-95 transition-transform"
          >
            Start Focus
          </button>
        ) : (
          <>
            <button
              onClick={handlePause}
              className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
            >
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              onClick={handleStop}
              className="px-6 py-3 bg-red-500/20 text-red-400 font-semibold rounded-xl hover:bg-red-500/30 transition-colors"
            >
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
}
