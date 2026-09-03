import { useState, useEffect, useCallback } from 'react';

export function useAuth() {
  const [credentials, setCredentials] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('adminCredentials');
      if (stored) {
        setCredentials(JSON.parse(stored));
      }
    } catch {
      // Invalid stored credentials
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (newCredentials) => {
    // In a real app, you'd validate against an API
    // For now, we just store the credentials
    sessionStorage.setItem('adminCredentials', JSON.stringify(newCredentials));
    setCredentials(newCredentials);
    window.dispatchEvent(new Event('admin-auth-change'));
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('adminCredentials');
    setCredentials(null);
    window.dispatchEvent(new Event('admin-auth-change'));
  }, []);

  return { credentials, login, logout, loading };
}