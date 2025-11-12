import { Outlet } from "react-router";
import { Header } from "@components/header";
import { Search } from "@components/search";
import { Toast } from "@components/toast";
import styles from "./appLayout.module.css";

export function AppLayout() {
  return (
    <div className={styles.app_container}>
      <Search />
      <main className={styles.main}>
        <Header />
        <div className={styles.content_container}>
          <Outlet />
        </div>
      </main>
      <Toast />
    </div>
  );
}
