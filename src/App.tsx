import { HashRouter, Route, Routes } from "react-router";
import { AppLayout } from "@components/appLayout";
import { AllTabs } from "@src/routes/allTabs";
import { Group } from "@src/routes/group";
import { usePopulateAppState } from "@src/hooks/usePopulateAppState";
import { useChromeListeners } from "@src/hooks/useChromeListeners";
import { useActiveTabListener } from "@src/hooks/useActiveTabListener";

function App() {
  usePopulateAppState();
  useChromeListeners();
  useActiveTabListener();

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<AllTabs />} />
          <Route path="group/:id" element={<Group />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
