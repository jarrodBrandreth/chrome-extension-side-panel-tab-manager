import { useMemo } from "react";
import { TabsSection } from "@components/tabsSection";
import { GroupsSection } from "@components/groupsSection";
import { useAppSelector } from "@store";
import { createSelectGroupTitleById } from "@store/groups/groupsSelectors";
import type { Group, Tab } from "@store/types";
import styles from "./search.module.css";

export function GroupResults({
  groupId,
  tabsInGroupResults,
  groupsResults,
  tabsResults,
}: GroupResultsProps) {
  const selectGroupTitleById = useMemo(() => createSelectGroupTitleById(), []);
  const groupTitle = useAppSelector((state) =>
    selectGroupTitleById(state, Number(groupId))
  );

  const groupTabsHeading = (
    <h3 className={styles.results_title}>{`Results found in ${groupTitle}`}</h3>
  );
  const otherResultsGroupsHeading = <h4 className="sr-only">groups</h4>;
  const otherResultsTabsHeading = <h4 className="sr-only"> tabs</h4>;

  return (
    <>
      <TabsSection
        heading={groupTabsHeading}
        tabs={tabsInGroupResults}
        showGroup
      />

      {(groupsResults.length > 0 || tabsResults.length > 0) && (
        <>
          <h3 className={styles.results_title}>In other groups and tabs</h3>
          <GroupsSection
            heading={otherResultsGroupsHeading}
            groups={groupsResults}
          />

          <TabsSection
            heading={otherResultsTabsHeading}
            tabs={tabsResults}
            showGroup
          />
        </>
      )}
    </>
  );
}

interface GroupResultsProps {
  groupId: string;
  tabsInGroupResults: Tab[];
  tabsResults: Tab[];
  groupsResults: Group[];
}
