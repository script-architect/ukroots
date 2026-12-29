"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Moving between pages: the loader appears only if the next page takes longer than half a second. */
export default function LoaderWatch() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.page === "wait") root.dataset.page = "out";
    let timer, stop;
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname) return;
      clearTimeout(timer);
      clearTimeout(stop);
      timer = setTimeout(() => { root.dataset.page = "wait"; }, 500);
      stop = setTimeout(() => { if (root.dataset.page === "wait") root.dataset.page = "out"; }, 8000);
    };
    // coming back with the browser's Back button restores the page as it was left
    const onShow = (e) => { if (e.persisted) root.dataset.page = "in"; };
    document.addEventListener("click", onClick);
    addEventListener("pageshow", onShow);
    return () => {
      clearTimeout(timer);
      clearTimeout(stop);
      document.removeEventListener("click", onClick);
      removeEventListener("pageshow", onShow);
    };
  }, [path]);

  return null;
}
