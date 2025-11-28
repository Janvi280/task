import { useCallback, useEffect, useState } from "react";
import type { TAuthor, FetchStatus } from "../types";
import api from "../api";

export const AUTHOR_KEY = "author";

const useAuthorData = () => {
  const [authorData, setAuthorData] = useState<TAuthor[]>([]);
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // ---- GET DATA ----
  const fetchAuthorData = useCallback(async () => {
    setFetchStatus("fetching");
    setErrorMessage(null);

    try {
      const res = await api.get(AUTHOR_KEY);
      setAuthorData(res.data);
      setFetchStatus("fetched");
    } catch (error: any) {
      setFetchStatus("failed");
      setErrorMessage(error?.error ?? "Failed to fetch author data");
    }
  }, []);

  useEffect(() => {
    fetchAuthorData();
  }, []);

  const addAuthor = useCallback(async (newAuthor: TAuthor) => {
    setFetchStatus("fetching");
    setErrorMessage(null);

    try {
      const res = await api.post(AUTHOR_KEY, newAuthor);

      // Update local state without refetch
      setAuthorData(res.data);

      setFetchStatus("fetched");
      return res;
    } catch (error: any) {
      setFetchStatus("failed");
      setErrorMessage(error?.error ?? "Failed to add author");
      throw error;
    }
  }, []);

  return {
    authorData,
    fetchStatus,
    errorMessage,
    fetchAuthorData,
    addAuthor,
  };
};

export default useAuthorData;
