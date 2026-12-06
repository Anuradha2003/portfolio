"use client";

import { useRouter } from "next/navigation";
import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

export type CommandItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  /** In-app route, opened with the router. */
  href?: string;
  /** Opened in a new tab, or the mail app for mailto: links. */
  external?: string;
  /** Text copied to the clipboard. */
  copy?: string;
};

const OPEN_EVENT = "command-menu:open";

// "⌘" on Apple devices, "Ctrl " elsewhere. The server render assumes "⌘" and React
// swaps in the real value after hydration without a mismatch.
const noSubscription = () => () => {};
const isApple = () => /mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent);
function useModKey() {
  return useSyncExternalStore(noSubscription, () => (isApple() ? "⌘" : "Ctrl "), () => "⌘");
}

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="6" />
      <path d="m14 14 4 4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * ⌘K / Ctrl K command palette on a native <dialog>: the browser handles focus trapping,
 * Escape and the backdrop. The input is an ARIA combobox that drives a listbox, so
 * screen readers announce the highlighted result while arrow keys move through it.
 */
export function CommandMenu({ items }: { items: CommandItem[] }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const modKey = useModKey();

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((item) => {
      const haystack = `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""} ${item.group}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [items, query]);

  const selected = Math.min(active, results.length - 1);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActive(0);
    setCopiedId(null);
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  const closeMenu = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) closeMenu();
        else openMenu();
      } else if (e.key === "/" && !isEditable(e.target) && !dialogRef.current?.open) {
        e.preventDefault();
        openMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, openMenu);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, openMenu);
      window.clearTimeout(closeTimer.current);
    };
  }, [openMenu, closeMenu]);

  // Keep the highlighted result in view when moving through a long list.
  useEffect(() => {
    document.getElementById(`${listId}-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected, listId]);

  const run = (item: CommandItem) => {
    if (item.copy) {
      navigator.clipboard
        ?.writeText(item.copy)
        .then(() => {
          setCopiedId(item.id);
          window.clearTimeout(closeTimer.current);
          closeTimer.current = window.setTimeout(closeMenu, 900);
        })
        .catch(() => {});
      return;
    }
    closeMenu();
    if (item.href) router.push(item.href);
    else if (item.external?.startsWith("mailto:")) window.location.href = item.external;
    else if (item.external) window.open(item.external, "_blank", "noopener,noreferrer");
  };

  const onInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((selected + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((selected - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[selected]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        className="hidden items-center gap-2 rounded-full border border-line bg-card py-1.5 pr-1.5 pl-3 text-sm text-ink-soft transition-colors hover:text-ink md:inline-flex"
      >
        <SearchIcon className="size-3.5" />
        Search
        <kbd className="rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[11px]">{modKey}K</kbd>
      </button>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Open the command menu"
        className="grid size-9 place-items-center rounded-full border border-line bg-card text-ink-soft transition-colors hover:text-ink md:hidden"
      >
        <SearchIcon className="size-4" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Command menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu(); // a click on the backdrop
        }}
        className="command-dialog mx-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="size-4 shrink-0 text-ink-soft" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `${listId}-${selected}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search pages, case studies and actions…"
            spellCheck={false}
            autoComplete="off"
            className="h-14 min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-soft focus-visible:outline-none"
          />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-ink-soft sm:block">
            Esc
          </kbd>
        </div>

        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
          {results.length === 0 ? (
            <li role="presentation" className="px-3 py-10 text-center text-sm text-ink-soft">
              No results for “{query}”.
            </li>
          ) : (
            results.map((item, i) => (
              <Fragment key={item.id}>
                {i === 0 || results[i - 1].group !== item.group ? (
                  <li
                    role="presentation"
                    className="px-3 pt-3 pb-1.5 text-[11px] font-medium tracking-wider text-ink-soft uppercase first:pt-1"
                  >
                    {item.group}
                  </li>
                ) : null}
                <li
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === selected}
                  onPointerMove={() => setActive(i)}
                  onClick={() => run(item)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm ${
                    i === selected ? "bg-ink/[0.06] text-ink" : "text-ink-soft"
                  }`}
                >
                  <span className="truncate font-medium">{item.label}</span>
                  <span className="shrink-0 text-xs text-ink-soft">
                    {copiedId === item.id ? "Copied ✓" : (item.hint ?? (item.external ? "↗" : "↵"))}
                  </span>
                </li>
              </Fragment>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 text-[11px] text-ink-soft">
          <span>↑ ↓ to move · ↵ to open · Esc to close</span>
          <span className="hidden sm:inline">{modKey}K anywhere</span>
        </div>
      </dialog>
    </>
  );
}

/** A small "Jump anywhere ⌘K" button for the hero that opens the same menu. */
export function CommandHint() {
  const modKey = useModKey();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="hidden items-center gap-2 rounded-full px-3 py-2.5 text-sm text-ink-soft transition-colors hover:text-ink md:inline-flex"
    >
      Jump anywhere
      <kbd className="rounded border border-line bg-card px-1.5 py-0.5 font-mono text-[11px]">{modKey}K</kbd>
    </button>
  );
}
