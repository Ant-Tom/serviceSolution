import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

/** Карточка проекта: фото, отрасль, название и задача. Вся карточка — ссылка. */
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { cover } = project;
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-luminous hover:shadow-[0_14px_34px_-20px_rgb(14_26_43/0.45)]"
    >
      <div className={`relative aspect-[3/2] overflow-hidden ${cover.fit === "contain" ? "bg-white" : "bg-secondary"}`}>
        <Image
          src={cover.src}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          className={`transition-transform duration-500 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04] ${
            cover.fit === "contain" ? "object-contain p-10" : "object-cover"
          }`}
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-sm font-medium text-luminous">{project.category}</span>
        <span className="flex items-start justify-between gap-3">
          <span className="font-heading text-lg leading-snug font-semibold">{project.title}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-luminous"
          />
        </span>
        <span className="line-clamp-3 text-sm text-muted-foreground">{project.task}</span>
      </div>
    </Link>
  );
}

export function ProjectGrid({ items, priorityCount = 0 }: { items: Project[]; priorityCount?: number }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p, i) => (
        <li key={p.slug} className="reveal">
          <ProjectCard project={p} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
