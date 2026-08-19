"use client"

import React, { useState, useEffect } from "react"
import {
  FolderHeart,
  Image as ImageIcon,
  Clock,
  Laptop,
  ArrowRight,
  ArrowDown,
  Sparkles,
  CheckCircle2,
  Sliders,
  RefreshCw,
  Eye,
} from "lucide-react"

interface SampleBoard {
  id: string
  name: string
  pinCount: number
  theme: string
  bgGradient: string
  previewImage: string
  accentColor: string
}

const SAMPLE_BOARDS: SampleBoard[] = [
  {
    id: "board-1",
    name: "Minimalist Landscapes",
    pinCount: 42,
    theme: "Nature & Mist",
    bgGradient: "from-blue-600 via-indigo-700 to-slate-900",
    accentColor: "bg-blue-500",
    previewImage:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "board-2",
    name: "Architectural Symmetry",
    pinCount: 28,
    theme: "Modern Brutalism",
    bgGradient: "from-amber-600 via-rose-700 to-zinc-900",
    accentColor: "bg-amber-500",
    previewImage:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "board-3",
    name: "Cyberpunk Nightscape",
    pinCount: 64,
    theme: "Neon & Rain",
    bgGradient: "from-fuchsia-600 via-purple-800 to-slate-950",
    accentColor: "bg-purple-500",
    previewImage:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80",
  },
]

const SCHEDULE_INTERVALS = ["Every 30 mins", "Every 1 hour", "Every 4 hours", "Daily at 9 AM"]

export function PipelinePreview() {
  const [selectedBoard, setSelectedBoard] = useState<SampleBoard>(SAMPLE_BOARDS[0])
  const [selectedInterval, setSelectedInterval] = useState<string>("Every 1 hour")
  const [isRotating, setIsRotating] = useState(false)
  const [activeStep, setActiveStep] = useState<number>(1)

  const handleRotateTrigger = () => {
    setIsRotating(true)
    setTimeout(() => {
      const nextIndex = (SAMPLE_BOARDS.findIndex((b) => b.id === selectedBoard.id) + 1) % SAMPLE_BOARDS.length
      setSelectedBoard(SAMPLE_BOARDS[nextIndex])
      setIsRotating(false)
    }, 600)
  }

  // Visual auto cycle for demonstration
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev % 4) + 1)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full">
      {/* 4-Step Pipeline Indicator Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
        {[
          {
            step: 1,
            label: "Pinterest Board",
            desc: "Authorized account source",
            icon: FolderHeart,
          },
          {
            step: 2,
            label: "Wallpaper",
            desc: "High-res pin image",
            icon: ImageIcon,
          },
          {
            step: 3,
            label: "Scheduler",
            desc: "Configured interval",
            icon: Clock,
          },
          {
            step: 4,
            label: "Your Mac",
            desc: "Native desktop rotation",
            icon: Laptop,
          },
        ].map((item, index) => {
          const Icon = item.icon
          const isCurrent = activeStep === item.step
          return (
            <div
              key={item.step}
              onClick={() => setActiveStep(item.step)}
              className={`relative cursor-pointer group flex flex-col p-3.5 rounded-2xl border transition-all duration-300 ${
                isCurrent
                  ? "bg-primary/10 border-primary/40 shadow-sm ring-1 ring-primary/20"
                  : "bg-secondary/40 border-border/60 hover:bg-secondary/70"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-semibold text-muted-foreground uppercase">
                  Step 0{item.step}
                </span>
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isCurrent ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                />
              </div>
              <div className="font-semibold text-xs text-foreground tracking-tight flex items-center gap-1.5">
                {item.label}
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{item.desc}</p>

              {/* Connecting arrow indicator for larger screens */}
              {index < 3 && (
                <div className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10">
                  <div className="w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground shadow-xs">
                    <ArrowRight className="w-2.5 h-2.5" />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* macOS Window Interactive Shell */}
      <div className="relative rounded-3xl border border-border/80 bg-card/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
        {/* macOS Window Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary/60 border-b border-border/60 select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
            <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Ronak Wallpaper Engine — Workflow Simulation
          </div>

          <div className="text-[11px] font-mono text-muted-foreground hidden sm:block">
            macOS Menu Bar Utility
          </div>
        </div>

        {/* Window Content */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Interactive App Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                1. Select Pinterest Board
              </span>
              <p className="text-xs text-muted-foreground">
                Choose from your authorized boards to sync wallpaper pins:
              </p>
            </div>

            {/* Board Selector Pills */}
            <div className="space-y-2">
              {SAMPLE_BOARDS.map((board) => {
                const isSelected = selectedBoard.id === board.id
                return (
                  <button
                    key={board.id}
                    onClick={() => setSelectedBoard(board)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-primary/10 border-primary/50 ring-1 ring-primary/20 shadow-xs"
                        : "bg-secondary/40 border-border/50 hover:bg-secondary/80"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${board.bgGradient} flex items-center justify-center text-white text-xs font-bold shadow-xs`}
                      >
                        {board.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-foreground">{board.name}</div>
                        <div className="text-[10px] text-muted-foreground">{board.theme}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {board.pinCount} Pins
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-primary" />}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Interval Configuration */}
            <div className="pt-2 space-y-2 border-t border-border/50">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                  2. Rotation Schedule
                </span>
                <span className="text-[11px] font-medium text-foreground">{selectedInterval}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SCHEDULE_INTERVALS.map((interval) => (
                  <button
                    key={interval}
                    onClick={() => setSelectedInterval(interval)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-medium border text-center transition-all ${
                      selectedInterval === interval
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-secondary/40 text-muted-foreground hover:text-foreground border-border/50"
                    }`}
                  >
                    {interval}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Rotate Button */}
            <button
              onClick={handleRotateTrigger}
              disabled={isRotating}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-medium transition-all active:scale-98 shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? "animate-spin text-primary" : ""}`} />
              {isRotating ? "Switching Wallpaper..." : "Simulate Next Wallpaper"}
            </button>
          </div>

          {/* Right Column: Mac Desktop Simulation Preview */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-border/80 shadow-lg bg-zinc-950 aspect-16/10">
              {/* Simulated Desktop Wallpaper Background */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out ${
                  isRotating ? "scale-105 filter blur-xs opacity-75" : "scale-100 opacity-100"
                }`}
                style={{
                  backgroundImage: `url(${selectedBoard.previewImage})`,
                }}
              />

              {/* Subtle Mac Desktop Overlay UI */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Simulated macOS Menu Bar */}
              <div className="absolute top-0 inset-x-0 h-6 bg-black/40 backdrop-blur-md flex items-center justify-between px-3 text-[10px] text-white/90 select-none border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-xs"></span>
                  <span className="font-medium hidden sm:inline">Finder</span>
                  <span className="text-white/60 hidden sm:inline">File</span>
                  <span className="text-white/60 hidden sm:inline">Edit</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center gap-1 bg-white/15 px-1.5 py-0.5 rounded text-[9px] font-mono">
                    <Sparkles className="w-2.5 h-2.5 text-amber-300" />
                    Engine Active
                  </span>
                  <span className="text-white/70">100%</span>
                  <span>Tue 9:41 AM</span>
                </div>
              </div>

              {/* Simulated Floating Menu Bar Popover Widget */}
              <div className="absolute top-9 right-3 w-56 sm:w-64 p-3 rounded-2xl bg-zinc-900/90 backdrop-blur-xl border border-white/15 shadow-2xl text-white select-none">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-semibold tracking-tight">
                      Ronak Wallpaper Engine
                    </span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-white/70 font-mono">
                    v0.1
                  </span>
                </div>

                <div className="mt-2.5 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-white/70">
                    <span>Source Board:</span>
                    <span className="font-medium text-white truncate max-w-[110px]">
                      {selectedBoard.name}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Rotation:</span>
                    <span className="font-medium text-emerald-400">{selectedInterval}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Storage:</span>
                    <span className="font-medium text-white/90">Local Mac Only</span>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60">
                  <span>Authorized Pinterest Sync</span>
                  <span className="text-emerald-400 font-mono font-medium">Synced</span>
                </div>
              </div>

              {/* Simulated macOS Dock at the bottom */}
              <div className="absolute bottom-2.5 inset-x-0 flex justify-center pointer-events-none">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 shadow-lg">
                  <div className="w-6 h-6 rounded-lg bg-blue-500/80 flex items-center justify-center text-[9px] text-white font-bold">
                    Finder
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/80 flex items-center justify-center text-[9px] text-white font-bold">
                    Safari
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[9px] text-white font-bold ring-1 ring-white/60">
                    RWE
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-slate-600/80 flex items-center justify-center text-[9px] text-white font-bold">
                    Settings
                  </div>
                </div>
              </div>
            </div>

            {/* Caption below preview */}
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground px-1">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3 text-primary" />
                Live UI simulation of wallpaper rotation on macOS
              </span>
              <span className="font-mono text-[10px]">Zero background clutter</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
