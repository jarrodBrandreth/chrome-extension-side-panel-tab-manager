import { GroupItem } from "@components/panelItem/groupItem";
import type { Group } from "@store/types";

export function GroupsSection({ heading, groups }: GroupSectionProps) {
  if (!groups.length) {
    return null;
  }

  return (
    <>
      {heading}
      <ul>
        {groups.map((group) => (
          <GroupItem group={group} key={group.id} />
        ))}
      </ul>
    </>
  );
}

interface GroupSectionProps {
  heading: React.JSX.Element;
  groups: Group[];
}
