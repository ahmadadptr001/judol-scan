"use client";

import { usePathname } from "next/navigation";

export default function HeaderPrivasi() {
  const pathname = usePathname();
  const isActivePrivasiPolice = pathname === "/kebijakan-privasi";
  const isActiveTerm = pathname === "/syarat-dan-ketentuan";

  return (
    <div className="p-4 flex items-center gap-5">
      <a
        href="/kebijakan-privasi"
        className={`text-xs hover:underline ${isActivePrivasiPolice ? "text-sky-600" : "text-black"}`}
      >
        Kebijakan Privasi
      </a>
      <a
        href="/syarat-dan-ketentuan"
        className={`text-xs hover:underline ${isActiveTerm ? "text-sky-600" : "text-black"}`}
      >
        Syarat dan Ketentuan
      </a>
    </div>
  );
}
