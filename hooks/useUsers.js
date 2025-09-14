"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";

export function useUsers() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get("https://dummyjson.com/users?limit=100");
      setData(data?.users || []);
    } catch (err) {
      setError(err?.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (cancelled) return;
      await fetchUsers();
    })();

    return () => {
      cancelled = true;
    };
  }, [fetchUsers]);

  return { data, loading, error, refetch: fetchUsers ,setData};
}
