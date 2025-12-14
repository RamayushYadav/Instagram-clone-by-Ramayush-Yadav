import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
export const useLoadPosts = (
  setPosts: (posts: any[]) => void,
  setPostLikeStatus: (status: boolean[]) => void,
  userId: string,
  onCacheLoaded?: (wasLoaded: boolean) => void
) => {
  useEffect(() => {
    const loadPostsFromStorage = async () => {
      console.log("Loading posts from AsyncStorage...");
      try {
        const cachedPosts = await AsyncStorage.getItem("userPosts");
        if (cachedPosts) {
          const parsedPosts = JSON.parse(cachedPosts);
          setPosts(parsedPosts);
          setPostLikeStatus(parsedPosts.map((p: any) => p.likes.includes(userId)));
          console.log("Loaded posts from AsyncStorage");
          onCacheLoaded?.(true);
        } else {
          console.log("No posts in AsyncStorage");
          onCacheLoaded?.(false); // ✅ important
        }
      } catch (error) {
        console.error("Error loading posts from AsyncStorage", error);
        onCacheLoaded?.(false); // ✅ important on error too
      }
    };

    loadPostsFromStorage();
  }, [userId]);
};
