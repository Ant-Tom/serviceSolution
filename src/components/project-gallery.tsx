"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "@/content/projects";

/** Галерея фото проекта: сетка превью и просмотр во весь экран (стрелки, Esc, свайп не нужен — кнопки крупные). */
export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    dialog.current?.removeAttribute("data-step");
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (d: number) => {
    dialog.current?.setAttribute("data-step", d < 0 ? "back" : "next");
    setIndex((i) => (i + d + images.length) % images.length);
  };
  const current = images[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[3/2] w-full overflow-hidden rounded-xl bg-secondary"
              aria-label={`Открыть фото ${i + 1} из ${images.length}`}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="(min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`Фото проекта: ${title}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="gallery m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        <div className="relative grid h-dvh w-screen place-items-center p-4 sm:p-12">
          {current && (
            <Image
              key={current.src}
              src={current.src}
              alt={`${title}, фото ${index + 1} из ${images.length}`}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-full w-auto max-w-full rounded-lg object-contain"
            />
          )}
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80 tabular-nums">
            {index + 1} / {images.length}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Закрыть"
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X aria-hidden="true" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Предыдущее фото"
                className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Следующее фото"
                className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
