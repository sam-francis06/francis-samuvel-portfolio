import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import {
  autocompleteCommand,
  executeTerminalCommand,
  SUPPORTED_COMMANDS,
  type TerminalLine,
} from '../utils/terminalEngine';
import SectionSignpost from './SectionSignpost';

interface TerminalProps {
  projects: ProjectItem[];
}

const INITIAL_BANNER: TerminalLine[] = [
  {
    type: 'heading',
    text: 'Francis Samuvel interactive shell (read-only)',
  },
  {
    type: 'muted',
    text: 'Type "help" or click a command pill to inspect resume data.',
  },
];

export default function Terminal({ projects }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_BANNER);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const result = executeTerminalCommand(trimmed, projects);

    setHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
    setHistoryIndex(-1);
    setInput('');

    if (result.action === 'clear') {
      setLines([]);
      return;
    }

    setLines((prev) => [
      ...prev,
      { type: 'command', text: `francis@portfolio:~$ ${trimmed}` },
      ...result.lines,
    ]);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const match = autocompleteCommand(input);
      if (match) setInput(match);
    }
  };

  const getLineClass = (type: TerminalLine['type']) => {
    switch (type) {
      case 'command':
        return 'text-[#D6D1CE] font-medium mt-3';
      case 'heading':
        return 'text-[#D6D1CE] font-semibold mt-1';
      case 'accent':
        return 'text-[#A09B99]';
      case 'error':
        return 'text-[#D6D1CE] underline decoration-[#766F69] underline-offset-4';
      case 'muted':
        return 'text-[#766F69]';
      default:
        return 'text-[#A09B99]';
    }
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="bg-section-gradient relative pb-20 pt-16 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionSignpost label="TERMINAL" className="mb-8 sm:mb-10" />

        <div className="floating-card overflow-hidden rounded-3xl">
          {/* Terminal Top Bar + Quick Command Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232323] bg-[#0D0C0C] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#232323] bg-[#000000] text-[#A09B99]">
                <TerminalIcon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="terminal-heading"
                  className="font-display text-sm font-semibold text-[#D6D1CE]"
                >
                  Interactive CLI
                </h2>
                <p className="font-mono text-[10px] text-[#766F69]">francis@portfolio:~</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SUPPORTED_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full border border-[#232323] bg-[#000000] px-3 py-1 font-mono text-[11px] text-[#A09B99] transition-colors hover:border-[#A09B99]/55 hover:text-[#D6D1CE]"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Output Area */}
          <div
            ref={outputRef}
            data-testid="terminal-output"
            onClick={() => inputRef.current?.focus()}
            className="h-[260px] cursor-text overflow-y-auto bg-[#000000] px-5 py-4 font-mono text-xs leading-relaxed sm:h-[290px] sm:px-6 sm:text-[13px]"
            aria-live="polite"
          >
            {lines.length === 0 ? (
              <p className="text-[#766F69]">
                Cleared. Type &quot;help&quot; to list commands.
              </p>
            ) : (
              lines.map((line, index) => (
                <div
                  key={`${index}-${line.text.slice(0, 16)}`}
                  className={`whitespace-pre-wrap break-words ${getLineClass(line.type)}`}
                >
                  {line.text}
                </div>
              ))
            )}
          </div>

          {/* Command Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2.5 border-t border-[#232323] bg-[#0D0C0C] px-5 py-3.5 sm:px-6"
          >
            <label
              htmlFor="portfolio-terminal-input"
              className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold text-[#A09B99]"
            >
              francis@portfolio:~$
            </label>
            <input
              ref={inputRef}
              id="portfolio-terminal-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="help, about, skills, projects, contact, clear"
              className="w-full bg-transparent font-mono text-xs text-[#D6D1CE] placeholder:text-[#766F69]/65 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full border border-[#232323] bg-[#000000] px-3.5 py-1 font-mono text-[11px] text-[#A09B99] transition-colors hover:border-[#A09B99]/60 hover:text-[#D6D1CE]"
            >
              Run
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
