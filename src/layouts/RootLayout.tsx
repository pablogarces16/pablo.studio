import { Outlet } from "react-router";
import { Nav } from "@/components";

export function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
