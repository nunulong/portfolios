import { useCallback, useEffect, useState } from 'react';
import { fetchBlogPosts } from '../utils/blogFeed';

export const useBlogFeed = () => {
  const [posts, setPosts] = useState([]);
  const [feedSourceUrl, setFeedSourceUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    const result = await fetchBlogPosts({ force });
    setPosts(result.posts);
    setFeedSourceUrl(result.feedSourceUrl);
    setLoading(false);
  }, []);

  useEffect(() => {
    load(false);
  }, [load]);

  return {
    posts,
    feedSourceUrl,
    loading,
    refresh: () => load(true),
  };
};
