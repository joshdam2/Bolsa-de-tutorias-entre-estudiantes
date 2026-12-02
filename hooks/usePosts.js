import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';

const usePosts = () => {
  const [q, setQ] = useState('');
  const [posts, setPosts] = useState([]);

  const load = useCallback(() => api.posts(q.trim()).then(setPosts).catch(() => setPosts([])), [q]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  return { posts, q, setQ, reload: load };
};

export default usePosts;
