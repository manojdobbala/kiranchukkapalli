import Image from "next/image";

export function Frame({
  caption,
  ratio = "4 / 3",
  src,
  alt,
  width = 1600,
  height = 1067,
  position = "center",
  fit = "cover",
  priority = false,
}: {
  caption?: string;
  ratio?: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  position?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
}) {
  if (!src) {
    return (
      <figure className="frame" style={{ aspectRatio: ratio }}>
        <span>
          Photograph to be added
          {caption ? <em>{caption}</em> : null}
        </span>
      </figure>
    );
  }

  return (
    <figure className={`frame photo fit-${fit}`} style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt || caption || ""}
        width={width}
        height={height}
        sizes="(max-width: 760px) 100vw, 640px"
        style={{ objectPosition: position }}
        priority={priority}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Slot({
  kind,
  title,
  detail,
  src,
  alt,
  caption,
}: {
  kind: string;
  title: string;
  detail: string;
  src?: string;
  alt?: string;
  caption?: string;
}) {
  return (
    <article className="slot">
      <Frame src={src} alt={alt} caption={caption} ratio="16 / 9" />
      <div className="pad">
        <p className="kicker">{kind}</p>
        <h3>{title}</h3>
        <p className="note">{detail}</p>
      </div>
    </article>
  );
}
