"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { PhotoModal } from "@/app/features/photos/PhotoModal/PhotoModal";
import { ConfirmModal } from "@/app/uikit/overlays/ConfirmModal/ConfirmModal";
import { useAuthStore } from "@/app/hooks/auth/useAuthStore";
import { useLike } from "@/app/hooks/shared/useLike";
import { useResolvedRepost } from "@/app/hooks/photos/useResolvedRepost";
import { usePhotoCommentsStore } from "@/app/hooks/photos/usePhotoCommentsStore";
import { likePhoto } from "@/services/api/likes";
import { repostPhoto } from "@/services/api/post";
import { getPhotoUrl } from "@/utils/photo";
import { Post as PostType, SharedPhoto } from "@/types";
import { PostHeader } from "../PostHeader/PostHeader";
import { PostStats } from "../PostStats/PostStats";
import { SharePostModal } from "../SharePostModal/SharePostModal";
import styles from "../Post/Post.module.scss";

interface PhotoRepostProps {
  post: PostType;
  photo: SharedPhoto;
  onRefresh: () => void;
}

export const PhotoRepost = ({ post, photo, onRefresh }: PhotoRepostProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const currentUser = useAuthStore((state) => state.currentUser);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [isUndoOpen, setIsUndoOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const loadedComments = usePhotoCommentsStore(
    (state) => state.commentsByPhotoId[photo.id],
  );

  const { liked, displayCount, likeLoading, toggleLike } = useLike({
    initialLiked: photo.liked,
    initialCount: photo.likesCount,
    onLike: likePhoto,
    id: photo.id,
  });

  const {
    reposted,
    displayCount: repostCount,
    repostLoading,
    repostToWall,
  } = useResolvedRepost({ photo });

  const isPhotoOwner = currentUser?.username === photo.user.username;
  const commentCount = loadedComments?.length ?? photo.commentsCount ?? 0;

  const isRepostOwner = currentUser?.username === post.repostedBy?.username;
  const author = {
    name: photo.user.name || photo.user.username,
    username: photo.user.username,
    avatar: photo.user.avatar,
  };

  const undoRepost = async () => {
    try {
      if (reposted) {
        await repostPhoto(photo.id);
      }
      setIsUndoOpen(false);
      onRefresh();
    } catch {
      toast.error(t("toasts.error"));
    }
  };

  return (
    <article>
      <PostHeader
        author={post.repostedBy ?? author}
        date={post.repostedAt ?? photo.createdAt}
        locale={locale}
        deleteLabel={t("post.undoRepost")}
        onDelete={isRepostOwner ? () => setIsUndoOpen(true) : undefined}
      />

      <PostHeader
        author={author}
        date={photo.createdAt}
        locale={locale}
        size="compact"
      />

      <div className={styles.contentWrapper}>
        <button
          type="button"
          className={styles.mediaContent}
          onClick={() => setIsPhotoOpen(true)}
        >
          <Image
            src={getPhotoUrl(photo)}
            alt={t("post.image")}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
          />
        </button>
      </div>

      <PostStats
        liked={liked}
        likeCount={displayCount}
        likeLoading={likeLoading}
        onToggleLike={toggleLike}
        commentCount={commentCount}
        onToggleComments={() => setIsPhotoOpen(true)}
        reposted={reposted}
        repostCount={repostCount}
        onOpenShare={() => setIsShareOpen(true)}
      />

      <PhotoModal
        photo={isPhotoOpen ? photo : null}
        author={author}
        onClose={() => setIsPhotoOpen(false)}
        likeState={{ liked, displayCount, likeLoading, onToggle: toggleLike }}
        repostState={{
          reposted,
          count: repostCount,
          loading: repostLoading,
          onToggle: () => setIsShareOpen(true),
        }}
      />

      <SharePostModal
        isOpen={isShareOpen}
        photoId={photo.id}
        isOwner={isPhotoOwner}
        isReposted={reposted}
        onClose={() => setIsShareOpen(false)}
        onShareToWall={repostToWall}
      />

      <ConfirmModal
        isOpen={isUndoOpen}
        title={t("post.undoRepostModalTitle")}
        description={t("post.undoRepostModalDescription")}
        confirmLabel={t("post.undoRepost")}
        onConfirm={undoRepost}
        onClose={() => setIsUndoOpen(false)}
      />
    </article>
  );
};
