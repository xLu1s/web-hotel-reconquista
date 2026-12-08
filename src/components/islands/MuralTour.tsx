import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export type MuralStop = { id: string; kicker: string; title: string; body: string };

type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  stops: MuralStop[];
};

function stopIndex(value: number, total: number) {
  if (total <= 1) return 0;
  return Math.min(total - 1, Math.floor(value * total));
}

/** Recorrido horizontal del mural, ligado al scroll. Sin movimiento si el sistema lo pide. */
export default function MuralTour({ src, width, height, alt, stops }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (value) => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return "0px";
    const travel = Math.max(0, image.scrollWidth - frame.clientWidth);
    return `${-value * travel}px`;
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (value) => {
      const next = stopIndex(value, stops.length);
      setActive((current) => (current === next ? current : next));
    });
  }, [scrollYProgress, stops.length]);

  const current = stops[active] ?? stops[0];

  return (
    <div data-mural>
      <div ref={sectionRef} className="mural-motion relative h-[320vh]" data-mural-motion>
        <div className="sticky top-0 flex h-svh flex-col justify-end overflow-hidden bg-iron text-stone">
          <p className="label absolute top-24 left-6 text-mustard md:left-12">El mural · 1967</p>
          <div ref={frameRef} className="relative mb-8 h-[38vh] min-h-52 overflow-hidden md:h-[46vh]">
            <motion.img
              ref={imageRef}
              src={src}
              width={width}
              height={height}
              alt={alt}
              style={{ x, aspectRatio: `${width} / ${height}` }}
              className="absolute top-0 left-0 h-full w-auto max-w-none"
            />
          </div>
          <div className="grid gap-6 px-6 pb-16 md:grid-cols-[1.1fr_1.4fr] md:px-12">
            <p className="font-display text-4xl md:text-6xl" data-mural-stop={current?.id}>
              {current?.title}
            </p>
            <p className="max-w-xl text-lg leading-relaxed text-stone/80">{current?.body}</p>
          </div>
          <ol className="absolute right-6 bottom-6 flex gap-3 md:right-12">
            {stops.map((stop, index) => (
              <li key={stop.id}>
                <span className={`block h-px w-8 ${index === active ? "bg-mustard" : "bg-stone/30"}`} />
                <span className="sr-only">{stop.title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mural-static bg-iron text-stone" data-mural-static>
        <div className="overflow-x-auto">
          <img src={src} width={width} height={height} alt={alt} className="h-56 w-auto max-w-none md:h-72" />
        </div>
        <ol className="grid gap-8 px-6 py-12 md:grid-cols-4 md:px-12">
          {stops.map((stop) => (
            <li key={stop.id}>
              <p className="label text-mustard">{stop.kicker}</p>
              <h3 className="mt-2 font-display text-3xl">{stop.title}</h3>
              <p className="mt-3 text-stone/80">{stop.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
