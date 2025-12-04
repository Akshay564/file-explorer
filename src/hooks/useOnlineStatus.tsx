import { useEffect, useRef, useState } from "react";

export default function useOnlineStatus(debounceMs = 300) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastChanged, setLastChanged] = useState(new Date());
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    function updateStatus(status: boolean) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setIsOnline(status);
        setLastChanged(new Date());
      }, debounceMs);
    }

    function handleOnline() {
      updateStatus(true);
    }

    function handleOffline() {
      updateStatus(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [debounceMs]);

  return { isOnline, lastChanged };
}
