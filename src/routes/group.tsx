import { useMemo } from "react";
import { useParams } from "react-router";
import { TabsSection } from "@components/tabsSection";
import { createSelectGroupTitleById } from "@store/groups/groupsSelectors";
import { useAppSelector } from "@store";
import { createSelectTabsByGroupId } from "@store/tabs/tabsSelectors";

export function Group() {
  const { id } = useParams();
  const selectGroupTitleById = useMemo(() => createSelectGroupTitleById(), []);
  const selectTabsByGroupId = useMemo(() => createSelectTabsByGroupId(), []);

  const groupTitle = useAppSelector((state) =>
    selectGroupTitleById(state, Number(id))
  );
  const tabs = useAppSelector((state) =>
    selectTabsByGroupId(state, Number(id))
  );

  const heading = <h2 className="sr-only">{groupTitle}</h2>;

  return (
    <section>
      <TabsSection heading={heading} tabs={tabs} />
    </section>
  );
}
