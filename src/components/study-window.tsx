import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const LEMMAS = {
  H7225: {
    form: "בְּרֵאשִׁית",
    lemma: "רֵאשִׁית",
    translit: "берешит",
    gloss: "в начале",
    grammar: "существительное с предлогом בְּ",
  },
  H1254: {
    form: "בָּרָא",
    lemma: "בָּרָא",
    translit: "бара",
    gloss: "сотворил",
    grammar: "глагол, 3 л., ед. ч.",
  },
  H430: {
    form: "אֱלֹהִים",
    lemma: "אֱלֹהִים",
    translit: "элохим",
    gloss: "Бог",
    grammar: "существительное",
  },
  H8064: {
    form: "הַשָּׁמַיִם",
    lemma: "שָׁמַיִם",
    translit: "ха-шамаим",
    gloss: "небо",
    grammar: "с артиклем הַ",
  },
  H776: {
    form: "הָאָרֶץ",
    lemma: "אֶרֶץ",
    translit: "ха-арец",
    gloss: "земля",
    grammar: "с артиклем הָ",
  },
} as const;

type LemmaId = keyof typeof LEMMAS;

const VERSE: Array<{ kind: "text"; value: string } | { kind: "word"; id: LemmaId; value: string }> = [
  { kind: "text", value: "В " },
  { kind: "word", id: "H7225", value: "начале" },
  { kind: "text", value: " " },
  { kind: "word", id: "H1254", value: "сотворил" },
  { kind: "text", value: " " },
  { kind: "word", id: "H430", value: "Бог" },
  { kind: "text", value: " " },
  { kind: "word", id: "H8064", value: "небо" },
  { kind: "text", value: " и " },
  { kind: "word", id: "H776", value: "землю" },
  { kind: "text", value: "." },
];

const CLAUSES: Array<{ id: LemmaId; role: string; hebrew: string; note: string }> = [
  { id: "H7225", role: "Обстоятельство", hebrew: "בְּרֵאשִׁית", note: "предложная группа" },
  { id: "H1254", role: "Сказуемое", hebrew: "בָּרָא", note: "глагол" },
  { id: "H430", role: "Подлежащее", hebrew: "אֱלֹהִים", note: "кто совершает" },
  { id: "H8064", role: "Дополнение", hebrew: "הַשָּׁמַיִם", note: "небо" },
  { id: "H776", role: "Дополнение", hebrew: "הָאָרֶץ", note: "земля, через союз וְ" },
];

const SCALES = ["text-base", "text-lg", "text-xl"] as const;

const tap =
  "transition-transform duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export function StudyWindow() {
  const [active, setActive] = useState<LemmaId>("H7225");
  const [pane, setPane] = useState<"text" | "syntax">("text");
  const [scale, setScale] = useState(1);
  const lemma = LEMMAS[active];

  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-desk shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <figcaption className="sr-only">
        Учебное окно Бытие 1:1: текст Синодального перевода и синтаксис стиха.
      </figcaption>

      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
        <p className="truncate font-sans text-sm text-quiet">StronexBible · альфа</p>
        <p className="shrink-0 font-sans text-sm text-quiet">Быт 1 · из 50</p>
      </div>

      <div className="flex items-end gap-1 bg-panel px-3 pt-2">
        <p className="rounded-t-md bg-gold px-3 py-2 font-sans text-sm font-medium text-gold-ink">
          Библия · Синодальный
        </p>
        <p className="hidden rounded-t-md bg-desk px-3 py-2 font-sans text-sm text-quiet sm:block">
          Синтаксис абзаца
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
        <div className="flex md:hidden" role="tablist" aria-label="Вид окна">
          <button
            type="button"
            role="tab"
            aria-selected={pane === "text"}
            className={`${tap} min-h-11 rounded-md px-3 font-sans text-sm ${
              pane === "text" ? "bg-gold text-gold-ink" : "text-quiet"
            }`}
            onClick={() => setPane("text")}
          >
            Текст
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={pane === "syntax"}
            className={`${tap} min-h-11 rounded-md px-3 font-sans text-sm ${
              pane === "syntax" ? "bg-gold text-gold-ink" : "text-quiet"
            }`}
            onClick={() => setPane("syntax")}
          >
            Синтаксис
          </button>
        </div>
        <p className="hidden font-sans text-sm text-quiet md:block">Кн. Бытие · гл. 1 · ст. 1</p>
        <div className="ms-auto flex items-center gap-1">
          <button
            type="button"
            className={`${tap} inline-flex size-11 items-center justify-center rounded-md text-quiet hover:text-fg disabled:opacity-40`}
            aria-label="Мельче"
            disabled={scale === 0}
            onClick={() => setScale((n) => Math.max(0, n - 1))}
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="font-serif text-sm text-quiet" aria-hidden="true">
            А
          </span>
          <button
            type="button"
            className={`${tap} inline-flex size-11 items-center justify-center rounded-md text-quiet hover:text-fg disabled:opacity-40`}
            aria-label="Крупнее"
            disabled={scale === SCALES.length - 1}
            onClick={() => setScale((n) => Math.min(SCALES.length - 1, n + 1))}
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="bg-parchment text-script md:grid md:grid-cols-2">
        <div className={pane === "syntax" ? "block px-4 py-5 md:px-5" : "hidden px-4 py-5 md:block md:px-5"}>
          <p className="font-sans text-sm text-script/70">Синтаксис · Быт 1:1</p>
          <h3 className="mt-1 font-serif text-2xl">Бытие</h3>
          <ul className="mt-4 space-y-1">
            {CLAUSES.map((clause) => {
              const on = clause.id === active;
              return (
                <li key={clause.id}>
                  <button
                    type="button"
                    onClick={() => setActive(clause.id)}
                    aria-pressed={on}
                    className={`${tap} flex w-full items-baseline justify-between gap-3 rounded-md px-2 py-2 text-left ${
                      on ? "bg-parchment-deep" : "hover:bg-parchment-deep/70"
                    }`}
                  >
                    <span>
                      <span className="block font-sans text-sm text-script/70">{clause.role}</span>
                      <span className="font-serif text-base">{clause.note}</span>
                    </span>
                    <span className="font-hebrew text-lg" lang="he" dir="rtl">
                      {clause.hebrew}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 border-t border-script/15 pt-4 font-serif text-base italic leading-relaxed text-script/80">
            Эти стихи представляют дело сотворения в его кратком изложении.
            <span className="mt-1 block font-sans text-sm not-italic text-script/70">
              Мэтью Генри, 1662–1714
            </span>
          </p>
        </div>

        <div
          className={
            pane === "text"
              ? "block border-script/15 px-4 py-5 md:border-s md:px-5"
              : "hidden border-script/15 px-4 py-5 md:block md:border-s md:px-5"
          }
        >
          <p className="font-sans text-sm text-script/70">Синодальный перевод · 66 кн.</p>
          <h3 className="mt-1 font-serif text-2xl">Бытие 1</h3>
          <p className={`mt-4 font-serif leading-relaxed ${SCALES[scale]}`}>
            <span className="me-2 font-sans text-sm text-script/70">¶ Быт 1:1</span>
            {VERSE.map((node, index) =>
              node.kind === "text" ? (
                <span key={index}>{node.value}</span>
              ) : (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActive(node.id)}
                  aria-pressed={active === node.id}
                  className={`${tap} rounded-sm px-0.5 ${
                    active === node.id ? "bg-parchment-deep" : "hover:bg-parchment-deep/80"
                  }`}
                >
                  {node.value}
                  <sup className="ms-0.5 font-sans text-xs text-strong">{node.id}</sup>
                </button>
              ),
            )}
          </p>
          <p className="mt-6 font-sans text-sm leading-relaxed text-script/70">
            Нажмите слово — номер Стронга откроется под стихом. В программе так же
            рядом лежат словарь, комментарий и второе окно перевода.
          </p>
        </div>
      </div>

      <div className="grid items-center gap-3 border-t border-line bg-ink px-4 py-4 sm:grid-cols-[auto_1fr]">
        <p className="font-hebrew text-3xl leading-none text-gold" lang="he" dir="rtl">
          {lemma.form}
        </p>
        <div>
          <p className="font-sans text-sm text-gold">
            {active}
            <span className="text-quiet"> · {lemma.translit} · {lemma.lemma}</span>
          </p>
          <p className="font-serif text-xl text-fg">{lemma.gloss}</p>
          <p className="font-sans text-sm text-quiet">{lemma.grammar}</p>
        </div>
      </div>
    </figure>
  );
}
