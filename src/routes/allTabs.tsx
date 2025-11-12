import { GroupsSection } from "@components/groupsSection";
import { TabsSection } from "@components/tabsSection";
import { selectAllGroupsSorted } from "@store/groups/groupsSelectors";
import { useAppSelector } from "@store";
import { selectSingleTabsSorted } from "@store/tabs/tabsSelectors";

export function AllTabs() {
  const tabs = useAppSelector(selectSingleTabsSorted);
  const groups = useAppSelector(selectAllGroupsSorted);

  const groupsHeading = <h2 className="sr-only">all groups</h2>;
  const tabsHeading = <h2 className="sr-only">all single tabs</h2>;
  return (
    <section>
      <GroupsSection heading={groupsHeading} groups={groups} />
      <TabsSection heading={tabsHeading} tabs={tabs} />
    </section>
  );
}
