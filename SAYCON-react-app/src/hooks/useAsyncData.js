import { useState, useEffect, useCallback } from 'react';

// Enhanced utility hook to load async data and track loading/error state.
// Includes retry functionality and structured error handling.
export default function useAsyncData(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isError, setIsError] = useState(false);

  const executeFetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    setIsError(false);

    try {
      const result = await fetcher();
      setData(result);
      setIsError(false);
    } catch (err) {
      const structuredError = {
        message: err.message || 'An error occurred while fetching data',
        code: err.code || 'UNKNOWN_ERROR',
        details: err.details || err.stack || null,
        timestamp: new Date().toISOString(),
      };
      setError(structuredError);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  const retry = useCallback(() => {
    executeFetch();
  }, [executeFetch]);

  useEffect(() => {
    executeFetch();
  }, deps);

  return { data, loading, error, retry, isError };
}
