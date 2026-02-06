'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import TaskList from '@/components/TaskList';
import FocusTimer from '@/components/FocusTimer';
import Achievements from '@/components/Achievements';
import { Task, Stats, Achievement } from '@/types';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<Stats>({ completedCount: 0, points: 0, streak: 0 });
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [newTask, setNewTask] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedTasks = localStorage.getItem('focusflow_tasks');
    const savedStats = localStorage.getItem('focusflow_stats');
    const savedAchievements = localStorage.getItem('focusflow_achievements');

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedStats) setStats(JSON.parse(savedStats));
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    } else {
      setAchievements([
        { id: 'first-task', icon: '🎯', name: 'First Steps', description: 'Complete your first task', unlocked: false },
        { id: 'five-tasks', icon: '🔥', name: 'On Fire', description: 'Complete 5 tasks', unlocked: false },
        { id: 'streak-3', icon: '⚡', name: 'Momentum Builder', description: '3-day streak', unlocked: false },
        { id: 'focus-master', icon: '🧘', name: 'Deep Focus', description: 'Complete 3 focus sessions', unlocked: false },
      ]);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('focusflow_tasks', JSON.stringify(tasks));
      localStorage.setItem('focusflow_stats', JSON.stringify(stats));
      localStorage.setItem('focusflow_achievements', JSON.stringify(achievements));
    }
  }, [tasks, stats, achievements, isLoading]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    
    const task: Task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    
    setTasks(prev => [task, ...prev]);
    setNewTask('');
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        const completed = !task.completed;
        if (completed) {
          setStats(s => {
            const newCount = s.completedCount + 1;
            if (newCount === 1) unlockAchievement('first-task');
            if (newCount === 5) unlockAchievement('five-tasks');
            return { ...s, completedCount: newCount, points: s.points + 10 };
          });
        } else {
          setStats(s => ({ ...s, completedCount: Math.max(0, s.completedCount - 1), points: Math.max(0, s.points - 10) }));
        }
        return { ...task, completed, completedAt: completed ? new Date().toISOString() : null };
      }
      return task;
    }));
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const unlockAchievement = (id: string) => {
    setAchievements(prev => prev.map(a => a.id === id ? { ...a, unlocked: true } : a));
  };

  const handleFocusComplete = () => {
    setStats(s => ({ ...s, points: s.points + 25 }));
    const count = parseInt(localStorage.getItem('focusflow_focus_count') || '0') + 1;
    localStorage.setItem('focusflow_focus_count', count.toString());
    if (count >= 3) unlockAchievement('focus-master');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl">🌊</span>
          <p className="mt-4 text-gray-400">Loading FocusFlow...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen pb-20">
      <Header stats={stats} />
      <div className="max-w-xl mx-auto px-4 pt-6 space-y-6">
        <form onSubmit={addTask} className="flex gap-3">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What needs focus?"
            className="flex-1 px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <button
            type="submit"
            disabled={!newTask.trim()}
            className="px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xl hover:scale-105 active:scale-95 disabled:opacity-50 transition-transform"
          >
            +
          </button>
        </form>

        <FocusTimer onComplete={handleFocusComplete} />
        
        <div>
          <h2 className="text-xl font-bold text-white mb-3">Tasks ({tasks.filter(t => !t.completed).length})</h2>
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        </div>

        <Achievements achievements={achievements} />
      </div>
    </main>
  );
}
