"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Home() {
  const pathname = usePathname();

  return (
    <div
      className={clsx("container min-h-screen", {
        "dark-mode": pathname === "/dark-mode",
        "light-mode": pathname === "/light-mode",
      })}
    >
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-8 text-center">
        <h1 className="text-3xl font-semibold">Light Mode</h1>
        <div className="buttons">
          <Link href="/dark-mode">
            <button>Dark-Mode</button>
          </Link>
          <Link href="/light-mode">
            <button>Light-Mode</button>
          </Link>
        </div>
        <p>Current pathname: {pathname}</p>
      </main>
    </div>
  );
}
