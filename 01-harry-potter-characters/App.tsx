import { useState } from "react";
import CharacterCard from "./CharacterCard";
import { filterCharacters } from "./characters";

export default function App() {
  const [query, setQuery] = useState("");
  const characters = filterCharacters(query);

  return <>
    <header className="hero">
      <h1>Harry Potter Characters</h1>
      <p>Find characters by name, house or keyword</p>
      <div className="search">
        <label htmlFor="character-search" className="visually-hidden">Search characters</label>
        <input id="character-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search characters" autoComplete="off" />
      </div>
    </header>
    <main className="results">
      <p role="status" className="visually-hidden">{characters.length} characters found</p>
      {characters.length ? <div className="cards">
        {characters.map(character => <CharacterCard key={character.id} character={character} />)}
      </div> : <p className="empty">No characters found. Try a different keyword.</p>}
    </main>
  </>;
}
