import { setupInstall } from "@src/background/install";
import { setupPanel } from "@src/background/panel";

init();

function init() {
  setupInstall();
  // fire and forget. errors are handled internally
  void setupPanel();
}
