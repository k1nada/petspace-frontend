import { useTranslations } from "next-intl";
import { Skeleton, SkeletonText } from "@/app/uikit/feedback/Skeleton/Skeleton";
import { IconButtonSkeleton } from "@/app/uikit/form/IconButton/IconButtonSkeleton";
import { PARENT_SIZE, PUPPY_SIZE } from "./GenerationCard";
import styles from "./GenerationCard.module.scss";

export const GenerationCardSkeleton = () => {
  const t = useTranslations();

  return (
    <div className={styles.card}>
      <div className={styles.images}>
        <div className={styles.parent}>
          <Skeleton shape="rounded" width={PARENT_SIZE} height={PARENT_SIZE} />
          <span className={styles.label}>
            <SkeletonText>{t("generatePuppy.mom")}</SkeletonText>
          </span>
          <span className={styles.breed}>
            <SkeletonText width={80} />
          </span>
        </div>

        <div className={styles.parent}>
          <Skeleton shape="rounded" width={PARENT_SIZE} height={PARENT_SIZE} />
          <span className={styles.label}>
            <SkeletonText>{t("generatePuppy.dad")}</SkeletonText>
          </span>
          <span className={styles.breed}>
            <SkeletonText width={80} />
          </span>
        </div>

        <div className={styles.puppyButton}>
          <Skeleton shape="rounded" width={PUPPY_SIZE} height={PUPPY_SIZE} />
        </div>
      </div>

      <div className={styles.info}>
        <SkeletonText width={180} />
        <SkeletonText width={220} />
        <span className={styles.date}>
          <SkeletonText width={90} />
        </span>
      </div>

      <div className={styles.actions}>
        <IconButtonSkeleton />
      </div>
    </div>
  );
};
