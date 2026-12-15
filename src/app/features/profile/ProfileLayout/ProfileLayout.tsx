"use client";

import { useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { getPosts } from "@/services/api/post";
import { useAuthStore } from "@/app/hooks/auth/useAuthStore";
import { useProfilePostsStore } from "@/app/hooks/profile/useProfilePostsStore";
import { getRelationshipStatus } from "@/utils/friends";
import { POSTS_PAGE_SIZE, getRefreshLimit, getWallDate } from "@/utils/post";
import { BannerInfo, Post } from "@/types";
import { Postwall } from "@/app/features/posts/Postwall/Postwall";
import { ProfileFriends } from "../friends/ProfileFriends/ProfileFriends";
import { PostCreator } from "@/app/features/posts/PostCreator/PostCreator";
import { ProfileBanner } from "../info/ProfileBanner/ProfileBanner";
import { ProfilePhotos } from "../photos/ProfilePhotos/ProfilePhotos";
import { ProfileLayoutSkeleton } from "./ProfileLayoutSkeleton";
import styles from "./ProfileLayout.module.scss";

interface ProfileLayoutProps {
  bannerInfo: BannerInfo;
}

export const ProfileLayout = ({ bannerInfo }: ProfileLayoutProps) => {
  const t = useTranslations();
  const currentUser = useAuthStore((state) => state.currentUser);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);
  const isOwner = currentUser?.username === bannerInfo.username;
  const { isFriend } = getRelationshipStatus(currentUser, bannerInfo.id);
  const postwallId = bannerInfo.postwallId;

  const storedPostwallId = useProfilePostsStore((state) => state.postwallId);
  const storedPosts = useProfilePostsStore((state) => state.posts);
  const hasLoaded = useProfilePostsStore((state) => state.hasLoaded);
  const hasMorePosts = useProfilePostsStore((state) => state.hasMore);
  const setStoredPosts = useProfilePostsStore((state) => state.setPosts);
  const addOlderPosts = useProfilePostsStore((state) => state.addOlderPosts);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const addStoredPost = useProfilePostsStore((state) => state.addPost);

  const postsLoading =
    !!postwallId && !(hasLoaded && storedPostwallId === postwallId);
  const posts = storedPostwallId === postwallId ? storedPosts : [];

  const refreshPosts = () => {
    if (!postwallId) return;
    getPosts(postwallId, { limit: getRefreshLimit(posts.length) })
      .then((page) => setStoredPosts(postwallId, page.posts, page.hasMore))
      .catch(() => toast.error(t("toasts.error")));
  };

  const showMorePosts = () => {
    const lastPost = posts[posts.length - 1];
    if (!postwallId || !lastPost || isLoadingMore) return;
    setIsLoadingMore(true);
    getPosts(postwallId, {
      before: getWallDate(lastPost),
      limit: POSTS_PAGE_SIZE,
    })
      .then((page) => addOlderPosts(page.posts, page.hasMore))
      .catch(() => toast.error(t("toasts.error")))
      .finally(() => setIsLoadingMore(false));
  };

  useEffect(() => {
    if (!postwallId) return;
    let cancelled = false;

    getPosts(postwallId, { limit: POSTS_PAGE_SIZE })
      .then((page) => {
        if (!cancelled) setStoredPosts(postwallId, page.posts, page.hasMore);
      })
      .catch(() => {
        if (cancelled) return;
        toast.error(t("toasts.error"));
        if (useProfilePostsStore.getState().postwallId !== postwallId) {
          setStoredPosts(postwallId, [], false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [postwallId, setStoredPosts, t]);

  const addCreatedPost = (post: Post) => {
    addStoredPost({ ...post, likesCount: 0, liked: false, comments: [] });
  };

  const friends = bannerInfo.friends ?? [];
  const photos = bannerInfo.photos ?? [];
  const canCreatePost = isOwner || isFriend;

  if (!isAuthChecked || postsLoading) {
    return <ProfileLayoutSkeleton />;
  }

  return (
    <div className={styles.layout}>
      <div className={styles.profileBanner}>
        <ProfileBanner bannerInfo={bannerInfo} />
      </div>
      <div className={styles.feedContainer}>
        {canCreatePost && currentUser && (
          <PostCreator
            name={currentUser.name || currentUser.username}
            isOwner={isOwner}
            avatar={currentUser.avatar}
            postwallId={postwallId ?? ""}
            onSuccess={addCreatedPost}
          />
        )}
        <Postwall
          posts={posts}
          onRefresh={refreshPosts}
          hasMore={hasMorePosts}
          isLoadingMore={isLoadingMore}
          onShowMore={showMorePosts}
        />
      </div>
      <div className={styles.rightColumn}>
        <ProfilePhotos
          username={bannerInfo.username}
          photos={photos}
          avatar={bannerInfo.avatar}
          name={bannerInfo.name}
        />
        <ProfileFriends username={bannerInfo.username} friends={friends} />
      </div>
    </div>
  );
};
