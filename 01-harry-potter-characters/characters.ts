export type Character = {
  id: string;
  name: string;
  house: "Gryffindor" | "Slytherin" | "Ravenclaw" | "Hufflepuff";
  icon: "bolt" | "book" | "chess" | "serpent" | "moon" | "plant";
  keywords: readonly string[];
};

export const characters: readonly Character[] = [
  { id: "harry", name: "Harry Potter", house: "Gryffindor", icon: "bolt", keywords: ["The Boy Who Lived", "Quidditch seeker", "lightning scar"] },
  { id: "hermione", name: "Hermione Granger", house: "Gryffindor", icon: "book", keywords: ["Hogwarts student", "books", "spells"] },
  { id: "ron", name: "Ron Weasley", house: "Gryffindor", icon: "chess", keywords: ["wizard chess", "Weasley family", "Hogwarts student"] },
  { id: "draco", name: "Draco Malfoy", house: "Slytherin", icon: "serpent", keywords: ["Hogwarts student", "Malfoy family", "Quidditch seeker"] },
  { id: "luna", name: "Luna Lovegood", house: "Ravenclaw", icon: "moon", keywords: ["Dumbledore’s Army", "The Quibbler", "Spectrespecs"] },
  { id: "cedric", name: "Cedric Diggory", house: "Hufflepuff", icon: "plant", keywords: ["Triwizard champion", "Hogwarts student", "Quidditch seeker"] },
];

export function filterCharacters(query: string, roster: readonly Character[] = characters): readonly Character[] {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return roster.filter(({ name, house, keywords }) => {
    const index = [name, house, ...keywords].join(" ").toLowerCase();
    return tokens.every(token => index.includes(token));
  });
}
