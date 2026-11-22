import { Fragment } from "react";

// Büyük harfli etiketlerde Türkçe "i → İ" dönüşümünü marka adlarında engeller (lang="it" ile yazılır).
const BRANDS = /(inciler\.ai|Terra di Datça|Yogga Mia|Casa di Datça)/g;

export default function BrandText({ text }: { text: string }) {
  return (
    <>
      {text.split(BRANDS).map((part, i) =>
        i % 2 ? (
          <span key={i} lang="it">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
