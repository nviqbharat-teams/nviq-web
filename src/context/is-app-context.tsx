"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  Suspense,
} from "react";
import { useSearchParams } from "next/navigation";

interface IsAppContextType {
  isApp: boolean;
}

const IsAppContext = createContext<IsAppContextType>({ isApp: false });

function SearchParamsWatcher({
  onParamChange,
}: {
  onParamChange: (val: boolean) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const isAppParam = searchParams.get("isApp") ?? searchParams.get("isapp");
    if (isAppParam !== null) {
      const lower = isAppParam.trim().toLowerCase();
      if (lower === "true" || lower === "1") {
        onParamChange(true);
      } else if (lower === "false" || lower === "0") {
        onParamChange(false);
      }
    }
  }, [searchParams, onParamChange]);

  return null;
}

export function IsAppProvider({ children }: { children: React.ReactNode }) {
  const [isApp, setIsApp] = useState(false);

  // Sync state with URL or sessionStorage on mount (browser-only, so after hydration)
  useEffect(() => {
    let next = false;
    try {
      const params = new URLSearchParams(window.location.search);
      const lower = (params.get("isApp") ?? params.get("isapp"))?.trim().toLowerCase();

      if (lower === "true" || lower === "1") {
        sessionStorage.setItem("isApp", "true");
        next = true;
      } else if (lower === "false" || lower === "0") {
        sessionStorage.removeItem("isApp");
      } else {
        next = sessionStorage.getItem("isApp") === "true";
      }
    } catch {
      // Handle environments without sessionStorage
    }
    document.documentElement.classList.toggle("is-app", next);
    // Reading sessionStorage/URL must wait for the client, so this one-time sync is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsApp(next);
  }, []);

  const handleParamChange = useCallback((val: boolean) => {
    try {
      if (val) {
        sessionStorage.setItem("isApp", "true");
        document.documentElement.classList.add("is-app");
      } else {
        sessionStorage.removeItem("isApp");
        document.documentElement.classList.remove("is-app");
      }
    } catch {
      // Handle environments without sessionStorage
    }
    setIsApp(val);
  }, []);

  return (
    <IsAppContext.Provider value={{ isApp }}>
      <Suspense fallback={null}>
        <SearchParamsWatcher onParamChange={handleParamChange} />
      </Suspense>
      {children}
    </IsAppContext.Provider>
  );
}

export function useIsApp(): boolean {
  const context = useContext(IsAppContext);
  return context ? context.isApp : false;
}
