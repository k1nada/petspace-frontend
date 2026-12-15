"use client";

import { useTranslations } from "next-intl";
import cn from "classnames";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Tip } from "@/app/uikit/feedback/Tip/Tip";
import { TipSkeleton } from "@/app/uikit/feedback/Tip/TipSkeleton";
import { Postwall } from "@/app/features/posts/Postwall/Postwall";
import { PostwallSkeleton } from "@/app/features/posts/Postwall/PostwallSkeleton";
import { SuggestedFriends } from "@/app/features/friends/SuggestedFriends/SuggestedFriends";
import { SuggestedFriendsSkeleton } from "@/app/features/friends/SuggestedFriends/SuggestedFriendsSkeleton";
import { SuggestionsStrip } from "@/app/features/friends/SuggestionsStrip/SuggestionsStrip";
import { SuggestionsStripSkeleton } from "@/app/features/friends/SuggestionsStrip/SuggestionsStripSkeleton";
import { getFeed } from "@/services/api/post";
import { useAuthStore } from "@/app/hooks/auth/useAuthStore";
import { useFeedStore } from "@/app/hooks/feed/useFeedStore";
import { useSuggestedFriendsStore } from "@/app/hooks/friends/useSuggestedFriendsStore";
import { loadSuggestions } from "@/app/hooks/friends/useSuggestedFriends";
import { POSTS_PAGE_SIZE, getRefreshLimit, getWallDate } from "@/utils/post";
import styles from "./FeedLayout.module.scss";

export const FeedLayout = () => {
  const t = useTranslations();
  const posts = useFeedStore((state) => state.posts);
  const postsLoaded = useFeedStore((state) => state.hasLoaded);
  const hasMorePosts = useFeedStore((state) => state.hasMore);
  const setPosts = useFeedStore((state) => state.setPosts);
  const addOlderPosts = useFeedStore((state) => state.addOlderPosts);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const suggestionsLoaded = useSuggestedFriendsStore(
    (state) => state.hasLoaded,
  );
  const setSuggestions = useSuggestedFriendsStore(
    (state) => state.setSuggestions,
  );
  const currentUser = useAuthStore((state) => state.currentUser);
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);
  const currentUsername = currentUser?.username;

  const pageReady = isAuthChecked && postsLoaded && suggestionsLoaded;

  useEffect(() => {
    if (!currentUsername) return;

    const needSuggestions = !useSuggestedFriendsStore.getState().hasLoaded;
    let cancelled = false;

    Promise.all([
      getFeed(currentUsername, { limit: POSTS_PAGE_SIZE }).catch(() => null),
      needSuggestions
        ? loadSuggestions(currentUsername).catch(() => null)
        : null,
    ]).then(([feedPage, newSuggestions]) => {
      if (cancelled) return;
      if (feedPage) {
        setPosts(feedPage.posts, feedPage.hasMore);
      } else {
        toast.error(t("toasts.error"));
        if (!useFeedStore.getState().hasLoaded) setPosts([], false);
      }

      if (needSuggestions) setSuggestions(newSuggestions ?? []);
    });

    return () => {
      cancelled = true;
    };
  }, [currentUsername, setPosts, setSuggestions, t]);

  const refreshPosts = () => {
    if (!currentUsername) return;
    getFeed(currentUsername, { limit: getRefreshLimit(posts.length) })
      .then((feedPage) => setPosts(feedPage.posts, feedPage.hasMore))
      .catch(() => toast.error(t("toasts.error")));
  };

  const showMorePosts = () => {
    const lastPost = posts[posts.length - 1];
    if (!currentUsername || !lastPost || isLoadingMore) return;
    setIsLoadingMore(true);
    getFeed(currentUsername, {
      before: getWallDate(lastPost),
      limit: POSTS_PAGE_SIZE,
    })
      .then((feedPage) => addOlderPosts(feedPage.posts, feedPage.hasMore))
      .catch(() => toast.error(t("toasts.error")))
      .finally(() => setIsLoadingMore(false));
  };

  if (!pageReady) {
    return (
      <div className={cn(styles.layout, styles.skeletonLayout)}>
        <div className={styles.content}>
          <div className={styles.strip}>
            <SuggestionsStripSkeleton />
          </div>
          <PostwallSkeleton count={10} />
        </div>
        <div className={styles.rightColumn}>
          <SuggestedFriendsSkeleton />
          <TipSkeleton
            title={t("common.didYouKnow")}
            text={t("feedTip.text")}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <div className={styles.strip}>
          <SuggestionsStrip tipText={t("feedTip.text")} />
        </div>
        <Postwall
          posts={posts}
          onRefresh={refreshPosts}
          hasMore={hasMorePosts}
          isLoadingMore={isLoadingMore}
          onShowMore={showMorePosts}
          emptyTitle={t("feed.friendsEmptyTitle")}
          emptyText={t("feed.friendsEmptyText")}
        />
      </div>
      <div className={styles.rightColumn}>
        <SuggestedFriends />
        <Tip title={t("common.didYouKnow")} text={t("feedTip.text")} />
      </div>
    </div>
  );
};
