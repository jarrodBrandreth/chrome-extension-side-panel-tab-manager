import { useState } from "react";
import { SearchResults } from "@components/search/searchResults";
import { SearchBar } from "@src/components/search/searchBar";

export function Search() {
  const [query, setQuery] = useState<null | string>(null);

  return (
    <aside>
      <SearchBar setQuery={setQuery} />
      {query && <SearchResults query={query} />}
    </aside>
  );
}
