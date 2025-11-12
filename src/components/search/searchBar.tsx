import { memo, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { IconButton } from "@components/Icon/iconButton";
import { SearchIcon, ClearIcon } from "@components/Icon";
import { useDebouncedCallback } from "@src/hooks/useDebouncedCallback";
import styles from "./search.module.css";

const SEARCH_TABS_LABEL = "Search Tabs and Groups";

function SearchBarComponent({ setQuery }: SearchBarProps) {
  const [value, setValue] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  // reset search input on any route change
  useEffect(() => {
    const pathChanged = location.pathname !== prevPathRef.current;

    if (pathChanged) {
      setValue("");
      setQuery("");
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname, setQuery]);

  // only debounce for onChange. Clearing search uses undebounced for instant change
  const debouncedUpdateSearchQuery = useDebouncedCallback((value: string) => {
    const queryValue = value.trim();
    setQuery(queryValue || "");
  }, 300);

  return (
    <form onSubmit={(e) => e.preventDefault()} className={styles.search_bar}>
      <IconButton
        className={styles.search_icons}
        buttonProps={{ title: SEARCH_TABS_LABEL }}
        Icon={SearchIcon}
        onClick={() => {
          // search runs onChange - blur input to match chrome bookmarks sidepanel behavior
          searchInputRef.current?.blur();
        }}
      />
      <label htmlFor="tab-search" className="sr-only">
        {SEARCH_TABS_LABEL}
      </label>
      <input
        ref={searchInputRef}
        value={value}
        type="search"
        id="tab-search"
        name="tab-search"
        placeholder={SEARCH_TABS_LABEL}
        onDrop={(e) => e.preventDefault()}
        onChange={(e) => {
          const input = e.target.value;
          setValue(input);
          debouncedUpdateSearchQuery(input);
        }}
      />
      {value && (
        <IconButton
          className={styles.search_icons}
          buttonProps={{ title: "Clear Search" }}
          Icon={ClearIcon}
          onClick={() => {
            setValue("");
            setQuery("");
          }}
        />
      )}
    </form>
  );
}

export const SearchBar = memo(SearchBarComponent);

interface SearchBarProps {
  setQuery: React.Dispatch<React.SetStateAction<string | null>>;
}
