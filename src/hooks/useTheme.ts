"use client";

import { useEffect, useSyncExternalStore } from "react";

const THEME_EVENT = "theme-change";

function subscribe(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener(THEME_EVENT, callback);

    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(THEME_EVENT, callback);
    };
}

function getSnapshot() {
    return localStorage.getItem("theme") === "dark";
}

function getServerSnapshot() {
    return false;
}

export function useTheme() {
    const isDark = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    const toggleTheme = () => {
        const nextIsDark = !isDark;
        localStorage.setItem("theme", nextIsDark ? "dark" : "light");
        window.dispatchEvent(new Event(THEME_EVENT));
    };

    return { isDark, toggleTheme };
}
