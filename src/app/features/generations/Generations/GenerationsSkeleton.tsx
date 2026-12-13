import { useTranslations } from "next-intl";
import { SkeletonText } from "@/app/uikit/feedback/Skeleton/Skeleton";
import { Card } from "@/app/uikit/layout/Card/Card";
import { CardTitle } from "@/app/uikit/layout/CardTitle/CardTitle";
import { GenerationCardSkeleton } from "../GenerationCard/GenerationCardSkeleton";
import styles from "./Generations.module.scss";

const SKELETON_CARDS_COUNT = 3;

export const GenerationsSkeleton = () => {
  const t = useTranslations();

  return (
    <Card as="section" className={styles.container}>
      <CardTitle as="h1">
        <SkeletonText>{t("generations.title")}</SkeletonText>
      </CardTitle>

      <ul className={styles.list}>
        {Array.from({ length: SKELETON_CARDS_COUNT }, (_, i) => (
          <li key={i}>
            <GenerationCardSkeleton />
          </li>
        ))}
      </ul>
    </Card>
  );
};
