import { useTranslations } from "next-intl";
import { TipSkeleton } from "@/app/uikit/feedback/Tip/TipSkeleton";
import { GenerationsSkeleton } from "../Generations/GenerationsSkeleton";
import styles from "./GenerationsLayout.module.scss";

export const GenerationsLayoutSkeleton = () => {
  const t = useTranslations();

  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <GenerationsSkeleton />
      </div>
      <div className={styles.rightColumn}>
        <TipSkeleton
          title={t("common.didYouKnow")}
          text={t("generationsTip.text")}
        />
      </div>
    </div>
  );
};
