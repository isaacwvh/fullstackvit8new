"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Home() {
  const pathname = usePathname();

  return (
    <div
      className={clsx(
        "container flex min-h-screen items-center justify-center font-sans",
        {
          "dark-mode": pathname === "/dark-mode",
          "light-mode": pathname === "/light-mode" || pathname === "/",
        }
      )}
    >
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight">
            {pathname === "/dark-mode" ? "Dark Mode" : "Light Mode"}
          </h1>
          <p className="max-w-md text-lg leading-8">
            Current pathname: {pathname}
          </p>
        </div>
        <div className="buttons">
          <Link href="/dark-mode">
            <button>Dark-Mode</button>
          </Link>
          <Link href="/light-mode">
            <button>Light-Mode</button>
          </Link>
        </div>
      </main>
    </div>
  );
}
