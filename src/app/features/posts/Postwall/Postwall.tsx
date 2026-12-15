"use client";

import { Post } from "../Post/Post";
import { PhotoRepost } from "../PhotoRepost/PhotoRepost";
import styles from "./Postwall.module.scss";
import { useTranslations } from "next-intl";
import { Post as PostType } from "@/types";
import { EmptyState } from "@/app/uikit/feedback/EmptyState/EmptyState";
import { Card } from "@/app/uikit/layout/Card/Card";
import { Button } from "@/app/uikit/form/Button/Button";

interface PostwallProps {
  posts: PostType[];
  onRefresh: () => void;
  emptyTitle?: string;
  emptyText?: string;
  hasMore: boolean;
  isLoadingMore: boolean;
  onShowMore: () => void;
}

export const Postwall = ({
  posts,
  onRefresh,
  emptyTitle,
  emptyText,
  hasMore,
  isLoadingMore,
  onShowMore,
}: PostwallProps) => {
  const t = useTranslations();

  return (
    <Card>
      {posts.length > 0 ? (
        <ul className={styles.list}>
          {posts.map((post) => (
            <li
              key={
                post.repostedBy
                  ? `${post.id}-${post.repostedBy.username}`
                  : post.id
              }
            >
              {post.photo ? (
                <PhotoRepost
                  post={post}
                  photo={post.photo}
                  onRefresh={onRefresh}
                />
              ) : (
                <Post post={post} onRefresh={onRefresh} />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          compact
          title={emptyTitle ?? t("feed.title")}
          text={emptyText ?? t("feed.text")}
        />
      )}
      {hasMore && (
        <Button
          appearance="secondary"
          className={styles.showMore}
          onClick={onShowMore}
          disabled={isLoadingMore}
        >
          {t("feed.showMore")}
        </Button>
      )}
    </Card>
  );
};
