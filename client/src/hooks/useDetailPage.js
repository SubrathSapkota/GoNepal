import { useState, useEffect } from 'react';

export function useDetailPage(fetcher, id) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    fetcher(id)
      .then(r => setData(r.data ?? r))
      .catch(() => setError('Could not load this item. Please try again.'))
      .finally(() => setLoading(false));
  }, [id]);           // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, error };
}
