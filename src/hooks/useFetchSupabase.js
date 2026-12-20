import { useEffect, useState } from "react";

const useFetchSupabase = (tableName = "products") => {
  const [data, setData] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      setData([]);
      setFetchError(
        "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
      );
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    let isMounted = true;

    const fetchTable = async () => {
      setIsLoading(true);
      setFetchError(null);

      try {
        const baseUrl = supabaseUrl.replace(/\/+$/, "");
        const response = await fetch(
          `${baseUrl}/rest/v1/${encodeURIComponent(tableName)}?select=*`,
          {
            headers: {
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
            },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          const responseText = await response.text();
          throw new Error(
            responseText || `Supabase request failed (${response.status}).`,
          );
        }

        const result = await response.json();
        if (isMounted) {
          setData(result);
          setFetchError(null);
        }
      } catch (error) {
        if (isMounted && error.name !== "AbortError") {
          setData([]);
          setFetchError(error.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchTable();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [tableName]);

  return { data, fetchError, isLoading };
};

export default useFetchSupabase;
