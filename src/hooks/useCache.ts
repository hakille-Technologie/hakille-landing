import { useCallback } from 'react';

const CACHE_PREFIX = 'app_cache_';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CacheItem<T> {
  data: T;
  timestamp: number;
}

export function useCache(namespace: string) {
  const getCached = useCallback(async (key: string) => {
    const cacheKey = `${CACHE_PREFIX}${namespace}_${key}`;
    const cached = localStorage.getItem(cacheKey);
    
    if (!cached) return null;
    
    const { data, timestamp }: CacheItem<any> = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    
    return data;
  }, [namespace]);

  const setCached = useCallback(async (key: string, data: any) => {
    const cacheKey = `${CACHE_PREFIX}${namespace}_${key}`;
    const cacheItem: CacheItem<any> = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(cacheKey, JSON.stringify(cacheItem));
  }, [namespace]);

  return { getCached, setCached };
} 