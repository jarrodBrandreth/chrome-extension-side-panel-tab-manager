import { useAppDispatch, useAppSelector } from "@store";
import { toggleShowCompact } from "@store/settings/settingsSlice";
import { CompactViewIcon, VisualViewIcon } from "@components/Icon";
import { IconButton } from "@components/Icon/iconButton";

export function ChangeViewButton() {
  const dispatch = useAppDispatch();
  const showCompact = useAppSelector((state) => state.settings.showCompact);
  const toggleCompact = () => dispatch(toggleShowCompact());

  const Icon = showCompact ? CompactViewIcon : VisualViewIcon;
  const title = showCompact ? "Compact View" : "Visual View";

  return (
    <IconButton
      buttonProps={{ title: title }}
      Icon={Icon}
      onClick={toggleCompact}
    />
  );
}
