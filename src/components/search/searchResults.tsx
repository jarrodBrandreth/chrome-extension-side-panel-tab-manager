import { useParams } from "react-router";
import { GroupResults } from "@components/search/groupResults";
import { AllResults } from "@components/search/allResults";
import { useSearchResults } from "./hooks/useSearchResults";
import styles from "./search.module.css";

export function SearchResults({ query }: SearchResultsProps) {
  const { id } = useParams();
  const groupId = id ? Number(id) : undefined;

  const { tabsResults, groupsResults, tabsInGroupResults, noResults } =
    useSearchResults(query, groupId);

  if (noResults) {
    return <NoResults />;
  }

  return (
    <section className={styles.results_container}>
      <h2 className="sr-only">Search Results</h2>
      {id !== undefined ? (
        <GroupResults
          groupId={id}
          tabsResults={tabsResults}
          groupsResults={groupsResults}
          tabsInGroupResults={tabsInGroupResults}
        />
      ) : (
        <AllResults tabsResults={tabsResults} groupsResults={groupsResults} />
      )}
    </section>
  );
}

function NoResults() {
  return (
    <section className={styles.results_container}>
      <h2 className="sr-only">Search Results</h2>
      <div className={styles.no_results_text}>
        <h3 className={styles.results_title}>No Results found</h3>
        <p>There are no tabs or groups that match your search</p>
      </div>
    </section>
  );
}

interface SearchResultsProps {
  query: string;
}
