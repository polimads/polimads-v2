"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

type Question = { question: string; answer: string };

export function QuestionAccordion({ questions, initialOpen = null }: { questions: readonly Question[]; initialOpen?: number | null }) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState(initialOpen);

  return (
    <div className="border-t border-line">
      {questions.map(({ question, answer }, index) => {
        const open = openIndex === index;
        const trigger = `${id}-question-${index}`;
        const panel = `${id}-answer-${index}`;
        const Icon = open ? Minus : Plus;

        return (
          <div key={question} className="border-b border-line">
            <h3>
              <button
                id={trigger}
                type="button"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group grid min-h-15 w-full cursor-pointer grid-cols-[1.5rem_minmax(0,1fr)_1.875rem] items-center gap-3 py-3.5 text-left focus-visible:outline-offset-[-2px] sm:grid-cols-[2rem_minmax(0,1fr)_2rem] sm:gap-4"
              >
                <span aria-hidden="true" className={`font-serif text-sm italic motion-safe:transition-colors ${open ? "text-accent" : "text-[#777777]"}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className="font-display text-base leading-snug font-semibold text-[#f3f0ed] sm:text-lg">{question}</span>
                <span aria-hidden="true" className={`grid aspect-square place-items-center rounded-full border motion-safe:transition-colors group-hover:border-accent/65 ${open ? "border-accent/65 text-accent" : "border-line text-muted"}`}>
                  <Icon size={14} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={trigger}
              inert={!open}
              className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-250 motion-safe:ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[67ch] pr-4 pb-4 pl-9 text-sm leading-relaxed text-muted sm:pr-8 sm:pb-5 sm:pl-12 sm:text-base">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
