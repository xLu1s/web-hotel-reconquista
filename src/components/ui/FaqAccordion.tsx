import * as Accordion from "@radix-ui/react-accordion";

export type FaqEntry = { id: string; question: string; answer: string };

/** Accordion de shadcn sobre el primitivo de Radix. El contenido está en el DOM. */
export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  return (
    <Accordion.Root type="single" collapsible className="border-y border-iron/15">
      {items.map((item) => (
        <Accordion.Item key={item.id} value={item.id} className="border-b border-iron/15 last:border-b-0">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-baseline justify-between gap-6 py-5 text-left font-display text-2xl leading-tight text-iron md:text-3xl">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="label shrink-0 text-olive transition-transform group-data-[state=open]:rotate-45"
              >
                +
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="max-w-3xl pb-6 text-lg leading-relaxed text-iron/85">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
