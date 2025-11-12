import { TabsSection } from "@components/tabsSection";
import { GroupsSection } from "@components/groupsSection";
import type { Group, Tab } from "@store/types";
import styles from "./search.module.css";

export function AllResults({ tabsResults, groupsResults }: AllResultsProps) {
  const groupsHeading = <h4 className="sr-only">groups</h4>;
  const tabsHeading = <h4 className="sr-only">tabs</h4>;

  return (
    <>
      <h3 className={styles.results_title}>
        Results found in all tabs and groups
      </h3>
      <GroupsSection heading={groupsHeading} groups={groupsResults} />
      <TabsSection heading={tabsHeading} tabs={tabsResults} showGroup />
    </>
  );
}

interface AllResultsProps {
  tabsResults: Tab[];
  groupsResults: Group[];
}
