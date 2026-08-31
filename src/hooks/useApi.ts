import React, { useCallback, useState } from 'react';
import { Alert } from 'react-native';

interface UseApiOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
  showErrorAlert?: boolean;
  errorTitle?: string;
}

export function useApi<T, Args extends unknown[]>(
  apiCall: (...args: Args) => Promise<T>,
  options: UseApiOptions<T> = {}
) {
  const { onSuccess, onError, showErrorAlert = true, errorTitle = 'Error' } = options;

  const execute = useCallback(
    async (...args: Args): Promise<T | null> => {
      try {
        const data = await apiCall(...args);
        onSuccess?.(data);
        return data;
      } catch (error) {
        const err = error instanceof Error ? error : new Error('An unknown error occurred');
        onError?.(err);
        
        if (showErrorAlert) {
          Alert.alert(errorTitle, err.message);
        }
        
        return null;
      }
    },
    [apiCall, onSuccess, onError, showErrorAlert, errorTitle]
  );

  return { execute };
}

export function useAsyncState<T>(initialValue: T | null = null) {
  const [data, setData] = useState<T | null>(initialValue);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async (promise: Promise<T>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await promise;
      setData(result);
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An unknown error occurred');
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(initialValue);
    setLoading(false);
    setError(null);
  }, [initialValue]);

  return { data, loading, error, execute, reset, setData };
}