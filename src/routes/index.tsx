import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { StudyWindow } from "@/components/study-window";

const REPO = "https://github.com/kamikoto8383/StronexBible";

const SHELLS = ["01", "02", "03", "04", "05", "06"];

const BUILD = `cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j"$(nproc)"`;

const POINTS = [
  {
    n: "01",
    title: "Рядом, а не вместо",
    body: "Перевод, синтаксис и комментарий живут в соседних окнах. Текст остаётся на месте, когда открывается разбор.",
  },
  {
    n: "02",
    title: "Стронг в строке",
    body: "Номера прямо в стихе. Для Ветхого Завета ставится H, для Нового — G, даже если в модуле префикса не было.",
  },
  {
    n: "03",
    title: "Синтаксис абзаца",
    body: "Члены предложения по стиху: сказуемое, подлежащее, дополнение, обстоятельство — с формой на языке оригинала.",
  },
  {
    n: "04",
    title: "Словари и комментарии",
    body: "Модули BibleQuote открываются как книги: вступления, словарные статьи и толкования, в том числе Мэтью Генри.",
  },
  {
    n: "05",
    title: "История и закладки",
    body: "Куда вернуться: место, модуль и время. Закладки лежат в меню программы, а не в отдельном сервисе.",
  },
  {
    n: "06",
    title: "Свои модули, офлайн",
    body: "Конвертер BibleQuote в SQLite понимает UTF-8, UTF-16, Windows-1251 и KOI8-R. После установки сеть не нужна.",
  },
];

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <a href="#top" className="inline-flex min-h-11 items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-8 w-auto" />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-fg uppercase">
              StronexBible
            </span>
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-[11px] font-medium tracking-[0.18em] text-quiet uppercase transition-colors hover:text-fg"
          >
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-6xl px-5">
        <section className="pt-8 pb-12 sm:pt-14 sm:pb-16">
          <p className="text-[11px] font-medium tracking-[0.2em] text-quiet uppercase">Linux · офлайн</p>
          <h1 className="mt-4 max-w-4xl text-[2.35rem] leading-[0.92] font-extrabold tracking-[-0.04em] text-fg uppercase sm:text-6xl lg:text-7xl">
            Писание крупно.
            <span className="mt-1 block text-violet">Разбор рядом.</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-quiet sm:text-base">
            Настольная программа для изучения Библии. Модули My Bible и BibleQuote — без сети.
          </p>
        </section>

        <section className="pb-14 sm:pb-20">
          <StudyWindow />
        </section>

        <section id="cards" className="pb-16 sm:pb-24">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SHELLS.map((n) => (
              <li key={n} className="overflow-hidden rounded-2xl border border-line bg-desk">
                <div className="aspect-[16/10] bg-panel" />
                <div className="px-4 py-4">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-quiet uppercase">{n}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="features" className="pb-16 sm:pb-24">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-extrabold tracking-[-0.04em] text-fg uppercase sm:text-4xl">Что уже есть в альфе</h2>
            <p className="mt-3 font-serif text-lg leading-relaxed text-quiet">
              Окно на экране выше — тихая модель рабочего стола. В самой программе
              панели плотнее: история чтения, менеджер модулей, закладки и несколько
              книг сразу.
            </p>
          </div>
          <div className="mt-10 border-t border-line py-8">
            <p className="font-sans text-sm text-gold">Возможности</p>
            <p className="mt-3 font-serif text-3xl text-fg sm:text-4xl">Модули My Bible, BibleQuote</p>
            <p className="mt-3 font-serif text-xl leading-relaxed text-quiet">
              Поддержка словарей, симфоний, комментариев, атласов
            </p>
          </div>
          <ul className="grid gap-x-14 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point.n} className="border-t border-line py-6">
                <p className="font-sans text-sm text-gold">{point.n}</p>
                <h3 className="mt-2 font-serif text-2xl text-fg">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-quiet">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="install" className="pb-16 sm:pb-24">
          <div className="rounded-2xl border border-line bg-desk px-5 py-8 text-fg sm:px-10 sm:py-10">
            <p className="font-sans text-sm text-script/70">Linux · Qt 6 · C++17</p>
            <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-[-0.04em] uppercase sm:text-4xl">Поставить на свой стол</h2>
            <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed">
              Исходники открыты. Нужны CMake 3.16 и Qt 6. Готовый пакет для Mint и
              Ubuntu ставится одной командой, если файл .deb уже скачан.
            </p>

            <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-2">
              <Command
                label="Сборка из исходников"
                command={BUILD}
              />
              <Command
                label="Пакет"
                command="sudo apt install ./bibleapp_*.deb"
              />
            </div>

            <p className="mt-6 font-sans text-sm leading-relaxed text-script/70">
              Скрипт <span className="font-mono">build_deb_universal.sh</span> собирает
              пакет, который запускается и на Mint 21.3, и на 22.3. Лицензия GPL-3.0.
            </p>
            <a
              href={REPO}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-1 font-sans font-medium text-script underline decoration-gold decoration-2 underline-offset-4"
            >
              github.com/kamikoto8383/StronexBible
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-sans text-sm text-quiet sm:flex-row sm:items-center sm:justify-between">
          <p>StronexBible · альфа для Linux</p>
          <p>Офлайн. My Bible и BibleQuote. GPL-3.0.</p>
        </div>
      </footer>
    </main>
  );
}

function Command({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-w-0 rounded-xl border border-line bg-panel p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-sans text-sm text-script/70">{label}</p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-1 rounded-md px-2 font-sans text-sm text-script transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? "Скопировано" : "Копировать"}
        </button>
      </div>
      <pre className="mt-2 overflow-x-auto font-mono text-sm leading-relaxed break-all text-script">
        <code>{command}</code>
      </pre>
    </div>
  );
}
