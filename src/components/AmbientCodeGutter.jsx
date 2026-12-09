import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  LEFT_CODE_SNIPPETS,
  RIGHT_CODE_SNIPPETS,
  TOKEN_COLORS,
} from '../data/codeSnippets';

const LINE_HEIGHT_PX = 21;
const ANCHOR_LINE = 13;

const ACCENT_STYLES = {
  sky: {
    caret: 'bg-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.95),0_0_22px_rgba(56,189,248,0.45)]',
    lineGlow: 'from-sky-400/[0.07] via-sky-300/[0.02] to-transparent',
    aura: 'bg-sky-400/[0.06]',
    pointer: '#7dd3fc',
  },
  emerald: {
    caret: 'bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.95),0_0_22px_rgba(52,211,153,0.45)]',
    lineGlow: 'from-emerald-400/[0.07] via-emerald-300/[0.02] to-transparent',
    aura: 'bg-emerald-400/[0.06]',
    pointer: '#6ee7b7',
  },
  violet: {
    caret: 'bg-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.95),0_0_22px_rgba(167,139,250,0.45)]',
    lineGlow: 'from-violet-400/[0.07] via-violet-300/[0.02] to-transparent',
    aura: 'bg-violet-400/[0.06]',
    pointer: '#c4b5fd',
  },
};

function sliceLineTokens(tokens, visibleChars) {
  let remaining = visibleChars;
  const typed = [];
  const ghost = [];

  for (const token of tokens) {
    if (remaining >= token.text.length) {
      typed.push(token);
      remaining -= token.text.length;
    } else if (remaining > 0) {
      typed.push({ type: token.type, text: token.text.slice(0, remaining) });
      ghost.push({ type: token.type, text: token.text.slice(remaining) });
      remaining = 0;
    } else {
      ghost.push(token);
    }
  }

  return { typed, ghost };
}

function getCharDelay(prevChar, isBurst) {
  if (isBurst) {
    return 14 + Math.floor(Math.random() * 10);
  }
  if (prevChar && '.({[:,'.includes(prevChar)) {
    return 75 + Math.floor(Math.random() * 45);
  }
  return 28 + Math.floor(Math.random() * 30);
}

function getLineCharAt(line, idx) {
  let offset = 0;
  for (const token of line.tokens) {
    if (idx < offset + token.text.length) {
      return token.text[idx - offset];
    }
    offset += token.text.length;
  }
  return '';
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function useHeroScrollOpacity() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const fadeStart = 40;
      const fadeDistance = Math.max(320, window.innerHeight * 0.55);
      const next = Math.max(0, Math.min(1, 1 - Math.max(0, scrollY - fadeStart) / fadeDistance));
      setOpacity(next);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return opacity;
}

function useLiveCodeTyper(snippets, initialDelayMs = 0, paused = false) {
  const reducedMotion = useReducedMotion();
  const hasStartedRef = useRef(false);
  const [state, setState] = useState({
    snippetIdx: 0,
    lineIdx: 0,
    charIdx: 0,
    isTyping: true,
    isFading: false,
    ghostActive: false,
    burstMode: false,
  });

  useEffect(() => {
    if (paused) return undefined;

    if (reducedMotion) {
      const firstSnippet = snippets[0];
      const lastIdx = firstSnippet.lines.length - 1;
      setState({
        snippetIdx: 0,
        lineIdx: lastIdx,
        charIdx: firstSnippet.lines[lastIdx].length,
        isTyping: false,
        isFading: false,
        ghostActive: false,
        burstMode: false,
      });
      return undefined;
    }

    let timerId;
    let cancelled = false;

    const schedule = (fn, ms) => {
      timerId = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const currentSnippet = snippets[state.snippetIdx];
    const currentLine = currentSnippet.lines[state.lineIdx];

    const step = () => {
      if (state.isFading) {
        schedule(() => {
          setState({
            snippetIdx: (state.snippetIdx + 1) % snippets.length,
            lineIdx: 0,
            charIdx: 0,
            isTyping: true,
            isFading: false,
            ghostActive: false,
            burstMode: false,
          });
        }, 450);
        return;
      }

      if (
        currentLine.ghostAt !== null &&
        state.charIdx === currentLine.ghostAt &&
        !state.ghostActive &&
        !state.burstMode
      ) {
        setState((prev) => ({ ...prev, ghostActive: true, isTyping: false }));
        return;
      }

      if (state.ghostActive) {
        schedule(() => {
          setState((prev) => ({
            ...prev,
            ghostActive: false,
            burstMode: true,
            isTyping: true,
            charIdx: prev.charIdx + 1,
          }));
        }, 320);
        return;
      }

      if (state.charIdx < currentLine.length) {
        const prevChar = state.charIdx > 0 ? getLineCharAt(currentLine, state.charIdx - 1) : '';
        const delay = getCharDelay(prevChar, state.burstMode);
        schedule(() => {
          setState((prev) => ({
            ...prev,
            isTyping: true,
            charIdx: prev.charIdx + 1,
          }));
        }, delay);
        return;
      }

      if (state.lineIdx < currentSnippet.lines.length - 1) {
        const pauseMs = currentLine.length === 0 ? 140 : 190;
        schedule(() => {
          setState((prev) => ({
            ...prev,
            lineIdx: prev.lineIdx + 1,
            charIdx: 0,
            isTyping: true,
            ghostActive: false,
            burstMode: false,
          }));
        }, pauseMs);
        return;
      }

      if (state.isTyping) {
        setState((prev) => ({ ...prev, isTyping: false }));
        return;
      }

      schedule(() => {
        setState((prev) => ({ ...prev, isFading: true }));
      }, 2100);
    };

    if (!hasStartedRef.current && initialDelayMs > 0) {
      hasStartedRef.current = true;
      schedule(step, initialDelayMs);
    } else {
      hasStartedRef.current = true;
      step();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [snippets, state, initialDelayMs, reducedMotion, paused]);

  return { ...state, reducedMotion };
}

function EditorPointer({ lineOffsetPx, charOffsetPx, color, active }) {
  return (
    <div
      className="pointer-events-none absolute top-0 left-0 transition-transform duration-700 ease-out"
      style={{
        transform: `translate3d(${charOffsetPx}px, ${lineOffsetPx}px, 0)`,
      }}
    >
      <div
        className="w-7 h-7 -translate-x-2 -translate-y-2 rounded-full blur-md transition-opacity duration-500"
        style={{
          backgroundColor: color,
          opacity: active ? 0.22 : 0.1,
        }}
      />
      <svg
        width="14"
        height="16"
        viewBox="0 0 14 16"
        fill="none"
        className="-translate-y-5 drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]"
      >
        <path
          d="M1.5 1.2L12.2 7.6L7.1 9.1L5.1 14.3L1.5 1.2Z"
          fill="#09090b"
          stroke={color}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function CodeStreamRail({ side, snippets, initialDelayMs, scrollOpacity }) {
  const paused = scrollOpacity <= 0.02;
  const { snippetIdx, lineIdx, charIdx, isTyping, isFading, ghostActive, reducedMotion } =
    useLiveCodeTyper(snippets, initialDelayMs, paused);

  const snippet = snippets[snippetIdx];
  const accent = ACCENT_STYLES[snippet.accent] || ACCENT_STYLES.sky;
  const scrollOffsetPx = Math.max(0, lineIdx - ANCHOR_LINE) * LINE_HEIGHT_PX;

  const isLeft = side === 'left';
  const visibleRow = Math.min(lineIdx, ANCHOR_LINE);
  const pointerY = (lineIdx + 0.85) * LINE_HEIGHT_PX;
  const pointerX = Math.min(220, 36 + charIdx * 5.8);

  const renderedLines = useMemo(() => {
    return snippet.lines.map((lineObj, idx) => {
      if (idx > lineIdx) return null;

      const isActiveLine = idx === lineIdx;
      const charsToShow = isActiveLine ? charIdx : lineObj.length;
      const { typed, ghost } = sliceLineTokens(lineObj.tokens, charsToShow);
      const distanceFromActive = Math.abs(lineIdx - idx);
      const lineOpacity = isActiveLine ? 0.95 : Math.max(0.28, 0.78 - distanceFromActive * 0.055);

      return {
        idx,
        isActiveLine,
        typed,
        ghost: isActiveLine && ghostActive ? ghost : [],
        opacity: lineOpacity,
      };
    });
  }, [snippet, lineIdx, charIdx, ghostActive]);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 bottom-0 ${
        isLeft ? 'left-0 code-rail-left code-mask-horizontal-left' : 'right-0 code-rail-right code-mask-horizontal-right'
      } hidden xl:block pointer-events-none select-none overflow-hidden z-0 transition-opacity duration-300 ease-out`}
      style={{ opacity: scrollOpacity }}
    >
      <div
        className="w-full h-full code-mask-vertical flex items-start justify-center pt-24 2xl:pt-28 px-2 xl:px-4 2xl:px-8 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(0, -${(1 - scrollOpacity) * 16}px, 0)`,
        }}
      >
        <div className={`w-full max-w-[340px] ${isLeft ? 'animate-code-float-left' : 'animate-code-float-right'}`}>
          <div
            className={`${
              isLeft ? 'code-plane-left' : 'code-plane-right'
            } relative w-full h-[420px] font-code text-[10px] xl:text-[10.5px] 2xl:text-[12px] leading-[21px] tracking-tight transition-opacity duration-500 ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {/* Soft ambient glow following the active coding row */}
            <div
              className={`absolute left-4 right-8 h-16 rounded-full blur-2xl pointer-events-none transition-transform duration-500 ease-out ${accent.aura}`}
              style={{
                transform: `translate3d(0, ${visibleRow * LINE_HEIGHT_PX - 18}px, 0)`,
              }}
            />

            {/* Scrolling borderless VS Code lines */}
            <div
              className="relative transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(0, -${scrollOffsetPx}px, 0)`,
              }}
            >
              {renderedLines.map((row) => {
                if (!row) return null;

                return (
                  <div
                    key={row.idx}
                    className={`relative flex items-center whitespace-pre h-[21px] px-1 ${
                      row.isActiveLine ? `bg-gradient-to-r ${accent.lineGlow}` : ''
                    }`}
                    style={{ opacity: row.opacity }}
                  >
                    <span className="w-6 shrink-0 text-[9px] text-zinc-700 text-right pr-2.5 select-none">
                      {String(row.idx + 1).padStart(2, '0')}
                    </span>

                    <span className="inline-flex items-center">
                      {row.typed.map((tok, tIdx) => (
                        <span key={tIdx} style={{ color: TOKEN_COLORS[tok.type] || '#D4D4D4' }}>
                          {tok.text}
                        </span>
                      ))}

                      {row.isActiveLine && (
                        <span
                          className={`inline-block w-[2px] h-[13px] ml-[1px] rounded-full ${accent.caret} ${
                            isTyping ? '' : 'animate-caret-blink'
                          }`}
                        />
                      )}

                      {row.ghost.length > 0 && (
                        <span className="italic text-zinc-500/55">
                          {row.ghost.map((tok) => tok.text).join('')}
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}

              {!reducedMotion && (
                <EditorPointer
                  lineOffsetPx={pointerY}
                  charOffsetPx={pointerX}
                  color={accent.pointer}
                  active={isTyping}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AmbientCodeGutter() {
  const scrollOpacity = useHeroScrollOpacity();

  return (
    <>
      <CodeStreamRail
        side="left"
        snippets={LEFT_CODE_SNIPPETS}
        initialDelayMs={0}
        scrollOpacity={scrollOpacity}
      />
      <CodeStreamRail
        side="right"
        snippets={RIGHT_CODE_SNIPPETS}
        initialDelayMs={350}
        scrollOpacity={scrollOpacity}
      />
    </>
  );
}
