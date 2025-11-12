import { useMemo } from "react";
import { useParams } from "react-router";
import { IconButton } from "@components/Icon/iconButton";
import { BackIcon } from "@components/Icon";
import { SortSelect } from "@components/menus/sortSelect";
import { ChangeViewButton } from "@components/changeViewButton";
import { useAppSelector } from "@store";
import { createSelectGroupById } from "@store/groups/groupsSelectors";
import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Heading />
      <div className={styles.actions_container}>
        <SortSelect />
        <ChangeViewButton />
      </div>
    </header>
  );
}

function Heading() {
  const { id } = useParams();
  if (id) {
    return <GroupHeading paramsId={id} />;
  }
  return <h1 className={styles.heading}>All Tabs</h1>;
}

function GroupHeading({ paramsId }: { paramsId: string }) {
  const selectGroupById = useMemo(() => createSelectGroupById(), []);
  const group = useAppSelector((state) =>
    selectGroupById(state, Number(paramsId))
  );

  // if something(another extension) changes a groups id paramsId wont match any group so navigate back
  if (!group) {
    window.history.back();
    return null;
  }

  const title = group.title;

  return (
    <>
      <IconButton Icon={BackIcon} onClick={() => window.history.back()} />
      <h1 className={styles.heading}>{title}</h1>
    </>
  );
}
