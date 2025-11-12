import { TabItem } from "@components/panelItem/tabItem";
import { resolveGroupTitle } from "@src/store/groups/utils";
import { useAppSelector } from "@store";
import { selectGroupsRecord } from "@store/groups/groupsSelectors";
import type { Tab } from "@store/types";

export function TabsSection({ heading, tabs, showGroup }: TabsSectionProps) {
  const groupsRecord = useAppSelector(selectGroupsRecord);

  if (!tabs.length) {
    return null;
  }

  return (
    <>
      {heading}
      <ul>
        {tabs.map((tab, i) => (
          <TabItem
            tab={tab}
            key={tab.id || i}
            groupLabel={
              showGroup
                ? resolveGroupTitle(groupsRecord, tab.groupId)
                : undefined
            }
          />
        ))}
      </ul>
    </>
  );
}

interface TabsSectionProps {
  heading: React.JSX.Element;
  tabs: Tab[];
  showGroup?: boolean;
}
