"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ArrowDown } from "lucide-react";

const Topic = createContext<[string, (topic: string) => void] | null>(null);

export function TopicProvider({ initial, children }: { initial: string; children: ReactNode }) {
  const selection = useState(initial);
  return <Topic.Provider value={selection}>{children}</Topic.Provider>;
}

export function useLeadTopic(initial: string) {
  const local = useState(initial);
  return useContext(Topic) ?? local;
}

export function TopicLink({ topic, children }: { topic: string; children: ReactNode }) {
  const selection = useContext(Topic);
  return (
    <a
      href="#request"
      onClick={(event) => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) selection?.[1](topic);
      }}
      className="group mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-5 py-3 font-semibold text-link hover:bg-link hover:text-background"
    >
      {children}
      <ArrowDown size={17} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
    </a>
  );
}
