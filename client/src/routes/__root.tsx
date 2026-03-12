import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { api } from "../lib/api";
import { useUserStore } from "../store/user.store";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const setUser = useUserStore((state) => state.setUser);

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
        console.log("res.data", res)
      } catch {
        setUser(null);
      }
    };

    fetchUser();
  }, [setUser]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}