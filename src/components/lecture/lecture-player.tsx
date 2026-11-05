"use client";

import {
  Bookmark,
  BookmarkPlus,
  Captions,
  ListVideo,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ScrollText,
  Search,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { addBookmarkAction, deleteBookmarkAction, lectureCheckAction } from "@/app/(app)/learn/lecture-actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { cueIndexAt, formatTime } from "@/lib/lecture/timeline";
import type { PreparedLecture } from "@/server/lectures/service";
import { ANIMATION_WINDOW_MS, cueWindowMs, LectureStage, ScaledStage } from "./stage";

type Bookmark = { id: string; positionMs: number; cueId: string | null; note: string | null };
type Mode = "audio" | "speech" | "silent";
const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
const SPEECH_GAP_MS = 350;

const noopSubscribe = () => () => {};
function subscribeReducedMotion(onChange: () => void) {
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function LecturePlayer({
  lecture,
  audioUrl,
  initialPositionMs = 0,
  initialBookmarks = [],
  mode: playerMode = "student",
  eyebrow,
  brand,
  endLinks = [],
  voiceNote,
}: {
  lecture: PreparedLecture;
  audioUrl: string | null;
  initialPositionMs?: number;
  initialBookmarks?: Bookmark[];
  mode?: "student" | "preview";
  eyebrow?: string;
  brand?: string;
  endLinks?: { label: string; href: string; primary?: boolean }[];
  voiceNote?: string | null;
}) {
  const { cues, durationMs } = lecture;
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const resumeAt = initialPositionMs > 3000 && initialPositionMs < durationMs - 5000 ? initialPositionMs : 0;

  // Browser capabilities, read without effects and without hydration mismatches (server assumes neither).
  const speechSupported = useSyncExternalStore(noopSubscribe, () => "speechSynthesis" in window, () => false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, () => matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  const clockMode: Mode = audioUrl ? "audio" : speechSupported ? "speech" : "silent";
  const [playing, setPlaying] = useState(false);
  const [ms, setMs] = useState(resumeAt);
  const [rate, setRate] = useState(1);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [panel, setPanel] = useState<"chapters" | "transcript" | "bookmarks">("chapters");
  const [query, setQuery] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [awaiting, setAwaiting] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState(initialBookmarks);
  const [note, setNote] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [ended, setEnded] = useState(false);

  // Mutable clock state shared by the drivers and the animation loop.
  const clock = useRef({ ms: resumeAt, startedAt: 0, base: resumeAt, speechCue: -1, token: 0, lastSaved: 0, handledPause: new Set<string>() });

  // ── Progress persistence (students only) ─────────────────────────────────
  const save = useCallback(
    (position: number) => {
      if (playerMode !== "student") return;
      clock.current.lastSaved = Date.now();
      void fetch("/api/lectures/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: lecture.itemId, positionMs: Math.round(position), durationMs: Math.round(durationMs) }),
        keepalive: true,
      }).catch(() => {});
    },
    [playerMode, lecture.itemId, durationMs],
  );
  useEffect(() => {
    const onHide = () => save(clock.current.ms);
    window.addEventListener("pagehide", onHide);
    const onVisibility = () => document.visibilityState === "hidden" && onHide();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [save]);

  // ── Speech (device voice) driver ─────────────────────────────────────────
  const speakNext = useRef<(index: number) => void>(() => {});
  const speakFrom = useCallback(
    (index: number) => {
      const synth = window.speechSynthesis;
      synth.cancel();
      const token = ++clock.current.token;
      const cue = cues[index];
      if (!cue) {
        setPlaying(false);
        setEnded(true);
        return;
      }
      clock.current.speechCue = index;
      clock.current.base = cue.startMs;
      clock.current.startedAt = performance.now();
      const voices = synth.getVoices();
      const voice = voices.find((v) => v.lang === "en-IN") ?? voices.find((v) => v.lang.startsWith("en-GB")) ?? voices.find((v) => v.lang.startsWith("en"));
      // Short sentences avoid engines that stop long utterances midway.
      const sentences = cue.narration.match(/[^.!?]+[.!?]*/g) ?? [cue.narration];
      sentences.forEach((sentence, i) => {
        const u = new SpeechSynthesisUtterance(sentence.trim());
        if (voice) u.voice = voice;
        u.rate = rate;
        if (i === sentences.length - 1) {
          u.onend = () => {
            if (token !== clock.current.token) return;
            if (cue.pause && !clock.current.handledPause.has(cue.id)) {
              clock.current.handledPause.add(cue.id);
              clock.current.ms = cue.endMs;
              setMs(cue.endMs);
              setPlaying(false);
              setAwaiting(cue.id);
              return;
            }
            setTimeout(() => token === clock.current.token && speakNext.current(index + 1), SPEECH_GAP_MS / rate);
          };
        }
        synth.speak(u);
      });
    },
    [cues, rate],
  );
  useEffect(() => {
    speakNext.current = speakFrom;
  }, [speakFrom]);

  // ── Unified controls ─────────────────────────────────────────────────────
  const pause = useCallback(() => {
    if (clockMode === "audio") audioRef.current?.pause();
    if (clockMode === "speech") {
      clock.current.token++;
      window.speechSynthesis.cancel();
    }
    setPlaying(false);
    save(clock.current.ms);
  }, [clockMode, save]);

  const play = useCallback(() => {
    setEnded(false);
    setAwaiting(null);
    if (clockMode === "audio") {
      const audio = audioRef.current;
      if (!audio) return;
      audio.playbackRate = rate;
      void audio.play().catch(() => setPlaying(false));
    } else if (clockMode === "speech") {
      speakFrom(cueIndexAt(cues, clock.current.ms));
    } else {
      clock.current.base = clock.current.ms;
      clock.current.startedAt = performance.now();
    }
    setPlaying(true);
  }, [clockMode, rate, speakFrom, cues]);

  const seek = useCallback(
    (target: number) => {
      const to = Math.max(0, Math.min(target, durationMs));
      clock.current.ms = to;
      setMs(to);
      setEnded(false);
      if (clockMode === "audio" && audioRef.current) audioRef.current.currentTime = to / 1000;
      if (clockMode !== "audio") {
        clock.current.base = to;
        clock.current.startedAt = performance.now();
        if (clockMode === "speech" && playing) speakFrom(cueIndexAt(cues, to));
      }
      save(to);
    },
    [clockMode, durationMs, playing, speakFrom, cues, save],
  );

  // Resume position for the audio element once its metadata is available.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !resumeAt) return;
    const set = () => (audio.currentTime = resumeAt / 1000);
    if (audio.readyState >= 1) set();
    else audio.addEventListener("loadedmetadata", set, { once: true });
  }, [resumeAt]);

  // ── Animation/clock loop ─────────────────────────────────────────────────
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const c = clock.current;
      let now: number;
      if (clockMode === "audio") now = (audioRef.current?.currentTime ?? 0) * 1000;
      else if (clockMode === "speech") {
        const cue = cues[c.speechCue];
        now = cue ? Math.min(c.base + (performance.now() - c.startedAt) * rate, cue.endMs) : c.ms;
      } else now = c.base + (performance.now() - c.startedAt) * rate;

      // Pause-for-question when playback crosses the end of a pausing cue.
      if (clockMode !== "speech") {
        const crossed = cues.find((q) => q.pause && !c.handledPause.has(q.id) && c.ms < q.endMs && now >= q.endMs);
        if (crossed) {
          c.handledPause.add(crossed.id);
          if (clockMode === "audio") audioRef.current?.pause();
          now = crossed.endMs;
          c.ms = now;
          setMs(now);
          setPlaying(false);
          setAwaiting(crossed.id);
          return;
        }
      }
      if (now >= durationMs) {
        c.ms = durationMs;
        setMs(durationMs);
        setPlaying(false);
        setEnded(true);
        save(durationMs);
        return;
      }
      c.ms = now;
      setMs(now);
      if (Date.now() - c.lastSaved > 10_000) save(now);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, clockMode, cues, rate, durationMs, save]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => () => void (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.cancel()), []);

  // ── Derived state ────────────────────────────────────────────────────────
  const cueIndex = cueIndexAt(cues, ms);
  const cue = cues[cueIndex]!;
  const msIntoCue = Math.max(0, ms - cue.startMs);
  // Each cue animates for its own window (reveals ~1.3 s, motions longer). A paused board shows its reveals
  // settled (the very first frame, mid fade-in, would otherwise be blank) but keeps motions where they are.
  const windowMs = cueWindowMs(lecture.scenes[cue.sceneIndex]!, cue.cueInScene);
  const animMs = reducedMotion
    ? windowMs
    : !playing
      ? Math.min(windowMs, Math.max(msIntoCue, ANIMATION_WINDOW_MS))
      : msIntoCue >= windowMs
        ? windowMs
        : Math.floor(msIntoCue / 16) * 16;
  const caption = captionsOn ? lecture.captions.find((c) => c.startMs <= ms && ms < c.endMs + 400)?.text : undefined;
  const chapterIndex = cue.sceneIndex;

  const onAnswer = useCallback(
    (questionId: string, label: string) => {
      const scene = lecture.scenes[cue.sceneIndex]!;
      const item = scene.items.find((i) => i.id === questionId);
      if (!item || item.kind !== "question") return;
      setAnswers((a) => ({ ...a, [questionId]: label }));
      if (playerMode === "student") void lectureCheckAction(lecture.itemId, questionId, label === item.correctOptionId);
    },
    [lecture, cue.sceneIndex, playerMode],
  );

  const stage = useMemo(
    () => (
      <LectureStage
        lecture={lecture}
        sceneIndex={cue.sceneIndex}
        cueInScene={cue.cueInScene}
        msIntoCue={animMs}
        answers={answers}
        onAnswer={onAnswer}
        interactive
        brand={brand}
      />
    ),
    [lecture, cue.sceneIndex, cue.cueInScene, animMs, answers, onAnswer, brand],
  );

  const toggle = () => (playing ? pause() : play());
  const skip = (delta: number) => {
    if (clockMode === "speech") seek(cues[Math.max(0, Math.min(cues.length - 1, cueIndex + Math.sign(delta)))]!.startMs);
    else seek(ms + delta);
  };
  const addMark = async () => {
    const r = await addBookmarkAction({ itemId: lecture.itemId, positionMs: Math.round(ms), cueId: cue.id, note: note.trim() || null });
    if (r.ok) {
      setBookmarks((b) => [...b, r.data].sort((x, y) => x.positionMs - y.positionMs));
      setNote("");
      setPanel("bookmarks");
    }
  };
  const fullscreenToggle = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void containerRef.current?.requestFullscreen();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).closest("input, textarea, select")) return;
    const k = e.key.toLowerCase();
    const actions: Record<string, () => void> = {
      " ": toggle,
      k: toggle,
      arrowleft: () => skip(-5000),
      j: () => skip(-10000),
      arrowright: () => skip(5000),
      l: () => skip(10000),
      c: () => setCaptionsOn((v) => !v),
      f: fullscreenToggle,
      b: () => playerMode === "student" && void addMark(),
      ">": () => setRate((r) => RATES[Math.min(RATES.indexOf(r) + 1, RATES.length - 1)]!),
      "<": () => setRate((r) => RATES[Math.max(RATES.indexOf(r) - 1, 0)]!),
    };
    const action = actions[k];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  const transcript = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lecture.scenes.map((scene, si) => ({
      title: scene.title,
      cues: cues.filter((c) => c.sceneIndex === si && (!q || c.narration.toLowerCase().includes(q))),
    }));
  }, [lecture.scenes, cues, query]);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={onKey}
        aria-label={`${lecture.title} — lecture player. Space to play or pause, arrows to seek, C for captions, F for fullscreen.`}
        className={cn("rounded-[16px] focus-visible:outline-2", fullscreen ? "flex h-full flex-col justify-center bg-black" : "")}
      >
        {audioUrl && (
          <audio ref={audioRef} preload="metadata" onPause={() => clockMode === "audio" && setPlaying(false)}>
            <source src={audioUrl} type="audio/mp4" />
            <source src={`${audioUrl}-webm`} type="audio/webm" />
          </audio>
        )}
        <div className="relative overflow-hidden rounded-t-[16px] bg-[#0f1623]">
          <ScaledStage>{stage}</ScaledStage>
          {caption && (
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[4%] flex justify-center px-[6%]">
              <p className="rounded-[8px] bg-black/75 px-3 py-1.5 text-center text-[clamp(12px,2.1vw,24px)] leading-snug text-white">{caption}</p>
            </div>
          )}
          {!playing && !awaiting && !ended && (
            <button type="button" onClick={play} aria-label="Play" className="absolute inset-0 grid place-items-center bg-black/25 transition-colors hover:bg-black/15">
              <span className="grid size-[clamp(56px,9vw,88px)] place-items-center rounded-full bg-white/95 text-[#0f1623] shadow-pop">
                <Play aria-hidden className="ml-1 size-[45%] fill-current" />
              </span>
            </button>
          )}
          {awaiting && (
            <div className="absolute inset-x-0 top-0 flex justify-center p-3">
              <p className="flex items-center gap-3 rounded-full bg-black/80 py-1.5 pr-1.5 pl-4 text-sm text-white">
                Answer on the board to continue
                <button type="button" onClick={play} className="rounded-full bg-white/15 px-3 py-1 text-xs hover:bg-white/25">
                  {Object.keys(answers).length ? "Continue" : "Skip"}
                </button>
              </p>
            </div>
          )}
          {ended && (
            <div className="absolute inset-0 grid place-items-center bg-[#0f1623]/90 p-6 text-center text-white">
              <div>
                <p className="font-serif text-2xl font-semibold sm:text-3xl">Lecture complete</p>
                <p className="mt-2 text-sm text-white/70">Watching is a start — practice shows what stuck.</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {endLinks.map((l) => (
                    <ButtonLink key={l.href} href={l.href} variant={l.primary ? "accent" : "secondary"}>
                      {l.label}
                    </ButtonLink>
                  ))}
                  <Button variant="secondary" onClick={() => seek(0)}>
                    <RotateCcw aria-hidden className="size-4" /> Watch again
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-b-[16px] border border-t-0 border-border bg-surface px-3 pt-2 pb-3 sm:px-4">
          <div className="relative">
            <input
              type="range"
              min={0}
              max={Math.round(durationMs)}
              step={100}
              value={Math.round(ms)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek"
              aria-valuetext={`${formatTime(ms)} of ${formatTime(durationMs)}, ${lecture.chapters[chapterIndex]?.title ?? ""}`}
              className="lecture-scrubber w-full"
              style={{ ["--progress" as string]: `${(ms / durationMs) * 100}%` }}
            />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-0">
              {lecture.chapters.slice(1).map((ch) => (
                <span key={ch.startMs} className="absolute -top-[3px] h-[6px] w-[2px] bg-surface" style={{ left: `${(ch.startMs / durationMs) * 100}%` }} />
              ))}
            </div>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1 sm:gap-2">
            <Button size="sm" variant="ghost" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => skip(-10000)} aria-label="Back 10 seconds">
              <RotateCcw aria-hidden className="size-4" />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => skip(10000)} aria-label="Forward 10 seconds">
              <RotateCw aria-hidden className="size-4" />
            </Button>
            <span className="px-1 font-mono text-[13px] text-fg-muted tabular-nums">
              {formatTime(ms)} / {formatTime(durationMs)}
            </span>
            <span className="hidden min-w-0 flex-1 truncate px-2 text-[13px] text-fg-subtle md:block">{lecture.chapters[chapterIndex]?.title}</span>
            <span className="ml-auto flex items-center gap-1">
              <label htmlFor="lecture-rate" className="sr-only">
                Playback speed
              </label>
              <select
                id="lecture-rate"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="h-8 rounded-[8px] border border-border bg-surface px-1.5 text-[13px] text-fg"
              >
                {RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}×
                  </option>
                ))}
              </select>
              <Button size="sm" variant="ghost" onClick={() => setCaptionsOn((v) => !v)} aria-pressed={captionsOn} aria-label="Captions">
                <Captions aria-hidden className={cn("size-4", captionsOn && "text-accent")} />
              </Button>
              {playerMode === "student" && (
                <Button size="sm" variant="ghost" onClick={() => void addMark()} aria-label="Bookmark this moment">
                  <BookmarkPlus aria-hidden className="size-4" />
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={fullscreenToggle} aria-label={fullscreen ? "Exit full screen" : "Full screen"}>
                {fullscreen ? <Minimize aria-hidden className="size-4" /> : <Maximize aria-hidden className="size-4" />}
              </Button>
            </span>
          </div>
          {clockMode !== "audio" && (
            <p className="mt-1 px-1 text-xs text-fg-subtle">
              {clockMode === "speech"
                ? "Narration audio isn't ready yet, so your device's voice is reading the lecture."
                : "Narration isn't available on this device: captions only."}
            </p>
          )}
          {voiceNote && clockMode === "audio" && <p className="mt-1 px-1 text-xs text-fg-subtle">{voiceNote}</p>}
          {resumeAt > 0 && ms === resumeAt && !playing && (
            <p className="mt-1 px-1 text-xs text-fg-muted">
              Resuming at {formatTime(resumeAt)} ·{" "}
              <button type="button" className="text-accent hover:underline" onClick={() => seek(0)}>
                Start from the beginning
              </button>
            </p>
          )}
        </div>
      </div>

      <aside className="rounded-[16px] border border-border bg-surface shadow-card">
        <div role="tablist" aria-label="Lecture panels" className="flex border-b border-border px-2">
          {(
            [
              ["chapters", "Chapters", ListVideo],
              ["transcript", "Transcript", ScrollText],
              ...(playerMode === "student" ? ([["bookmarks", `Bookmarks${bookmarks.length ? ` · ${bookmarks.length}` : ""}`, Bookmark]] as const) : []),
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              role="tab"
              aria-selected={panel === key}
              onClick={() => setPanel(key)}
              className={cn(
                "-mb-px flex items-center gap-1.5 border-b-2 px-3 py-3 text-[13px] font-medium",
                panel === key ? "border-accent text-fg" : "border-transparent text-fg-muted hover:text-fg",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </button>
          ))}
        </div>
        <div className="max-h-[min(70vh,560px)] overflow-y-auto p-2">
          {panel === "chapters" && (
            <ol>
              {lecture.chapters.map((ch, i) => (
                <li key={ch.startMs}>
                  <button
                    type="button"
                    onClick={() => seek(ch.startMs)}
                    aria-current={i === chapterIndex ? "true" : undefined}
                    className={cn("flex w-full items-baseline gap-3 rounded-[10px] px-3 py-2.5 text-left text-sm hover:bg-surface-2", i === chapterIndex && "bg-accent-soft")}
                  >
                    <span className="font-mono text-xs text-fg-subtle tabular-nums">{formatTime(ch.startMs)}</span>
                    <span className={cn(i === chapterIndex && "font-medium text-accent")}>{ch.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {panel === "transcript" && (
            <div>
              <div className="relative mb-2 px-1">
                <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-subtle" />
                <label htmlFor="transcript-search" className="sr-only">
                  Search the transcript
                </label>
                <Input id="transcript-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search transcript" className="h-9 pl-9 text-sm" />
              </div>
              {transcript.map((group) =>
                group.cues.length === 0 ? null : (
                  <div key={group.title} className="mb-3">
                    <p className="px-2 pt-2 pb-1 text-xs font-semibold text-fg-subtle">{group.title}</p>
                    {group.cues.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => seek(c.startMs)}
                        className={cn("block w-full rounded-[8px] px-2 py-1.5 text-left text-[13px] leading-relaxed hover:bg-surface-2", c.id === cue.id ? "bg-accent-soft text-fg" : "text-fg-muted")}
                      >
                        <span className="mr-2 font-mono text-[11px] text-fg-subtle tabular-nums">{formatTime(c.startMs)}</span>
                        {c.narration}
                      </button>
                    ))}
                  </div>
                ),
              )}
              {transcript.every((g) => g.cues.length === 0) && <p className="px-2 py-4 text-sm text-fg-muted">No matches.</p>}
            </div>
          )}
          {panel === "bookmarks" && (
            <div className="space-y-2 p-1">
              <div className="flex gap-2">
                <label htmlFor="bookmark-note" className="sr-only">
                  Bookmark note
                </label>
                <Input id="bookmark-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder={`Note at ${formatTime(ms)} (optional)`} maxLength={280} className="h-9 text-sm" />
                <Button size="sm" onClick={() => void addMark()}>
                  Add
                </Button>
              </div>
              {bookmarks.length === 0 ? (
                <p className="px-1 py-3 text-sm text-fg-muted">Bookmark a moment to come back to it (press B while watching).</p>
              ) : (
                <ul>
                  {bookmarks.map((b) => (
                    <li key={b.id} className="flex items-start gap-2 rounded-[10px] px-2 py-2 hover:bg-surface-2">
                      <button type="button" onClick={() => seek(b.positionMs)} className="min-w-0 flex-1 text-left text-sm">
                        <span className="font-mono text-xs text-accent tabular-nums">{formatTime(b.positionMs)}</span>{" "}
                        <span className="text-fg-muted">{b.note ?? cues.find((c) => c.id === b.cueId)?.narration.slice(0, 70) ?? ""}</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Delete bookmark"
                        onClick={async () => {
                          const r = await deleteBookmarkAction(b.id);
                          if (r.ok) setBookmarks((all) => all.filter((x) => x.id !== b.id));
                        }}
                        className="text-fg-subtle hover:text-danger"
                      >
                        <Trash2 aria-hidden className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        {eyebrow && <p className="border-t border-border px-4 py-3 text-xs text-fg-subtle">{eyebrow}</p>}
      </aside>
    </div>
  );
}
