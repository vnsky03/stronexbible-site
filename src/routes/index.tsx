import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { StudyWindow } from "@/components/study-window";

const REPO = "https://github.com/kamikoto8383/StronexBible";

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
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-serif text-lg text-fg">
            <img src="/logo.png" alt="" className="h-10 w-auto" />
            Stronex<span className="text-gold">Bible</span>
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-sans text-sm text-quiet transition-colors hover:text-fg"
          >
            GitHub
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-6xl px-5">
        <section className="grid items-end gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-24">
          <div className="border-s border-gold ps-5">
            <p className="font-sans text-sm text-gold">Альфа · Linux · офлайн</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-fg sm:text-5xl">
              Писание крупно. Разбор — рядом.
            </h1>
            <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-quiet sm:text-xl">
              Настольная программа для изучения Библии. Модули BibleQuote,
              параллельные переводы, номера Стронга, синтаксис стиха, словари
              и комментарии — без сети.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#install"
                className="inline-flex min-h-11 items-center rounded-md bg-gold px-5 font-sans font-medium text-gold-ink transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                Как поставить
              </a>
              <a
                href={REPO}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-md border border-line px-5 font-sans text-fg transition-transform duration-150 ease-out hover:border-quiet active:scale-[0.96]"
              >
                Исходный код
              </a>
            </div>
          </div>
          <StudyWindow />
        </section>

        <section id="features" className="pb-16 sm:pb-24">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl text-fg sm:text-4xl">Что уже есть в альфе</h2>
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
          <div className="rounded-lg bg-parchment px-5 py-8 text-script sm:px-10 sm:py-10">
            <p className="font-sans text-sm text-script/70">Linux · Qt 6 · C++17</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Поставить на свой стол</h2>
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
    <div className="min-w-0 rounded-md bg-parchment-deep p-4">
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
