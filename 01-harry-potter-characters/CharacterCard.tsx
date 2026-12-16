import type { Character } from "./characters";

const symbols: Record<Character["icon"], string> = {
  bolt: "M20 2 7 17h9l-3 13 13-16h-9l3-12Z",
  book: "M4 6c5-2 9-1 12 3 3-4 7-5 12-3v19c-5-2-9-1-12 3-3-4-7-5-12-3V6Zm12 3v19",
  chess: "M6 27h20v-4h-3l1-8c1-5-3-9-9-9V3l-7 6-2 6 6 1 4-4c1 6-2 9-5 11H6v4Z",
  serpent: "M10 26c11 4 19-1 18-7-1-7-16-2-16-8 0-4 5-6 10-5M20 3l5 3-5 4",
  moon: "M25 21A12 12 0 0 1 11 5a12 12 0 1 0 14 16Z",
  plant: "M16 28V12m0 8C8 20 4 14 5 7c7 0 11 4 11 10m0 1c6 0 11-5 11-12-6 0-11 5-11 11",
};

export default function CharacterCard({ character }: { character: Character }) {
  const { name, house, icon, keywords } = character;
  return <article className="card">
    <span className="card__badge" data-house={house} aria-hidden="true">
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={symbols[icon]} />
      </svg>
    </span>
    <h2>{name}</h2>
    <p>{[house, ...keywords].join(", ")}</p>
  </article>;
}
