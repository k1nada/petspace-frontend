"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "react-toastify";
import { Tip } from "@/app/uikit/feedback/Tip/Tip";
import { useAuthStore } from "@/app/hooks/auth/useAuthStore";
import { useGenerationsStore } from "@/app/hooks/generations/useGenerationsStore";
import { deleteGeneration, getGenerations } from "@/services/api/generations";
import { Generations } from "../Generations/Generations";
import { GenerationsLayoutSkeleton } from "./GenerationsLayoutSkeleton";
import styles from "./GenerationsLayout.module.scss";

export const GenerationsLayout = () => {
  const t = useTranslations();
  const currentUser = useAuthStore((state) => state.currentUser);
  const generations = useGenerationsStore((state) => state.generations);
  const hasLoaded = useGenerationsStore((state) => state.hasLoaded);
  const setGenerations = useGenerationsStore((state) => state.setGenerations);
  const removeFromStore = useGenerationsStore(
    (state) => state.removeGeneration,
  );
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    getGenerations()
      .then(setGenerations)
      .catch(() => setHasError(true));
  }, [currentUser, setGenerations]);

  const removeGeneration = async (id: string) => {
    try {
      await deleteGeneration(id);
      removeFromStore(id);
    } catch {
      toast.error(t("generations.deleteError"));
    }
  };

  if (!hasLoaded && !hasError) {
    return <GenerationsLayoutSkeleton />;
  }

  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <Generations
          generations={generations}
          hasError={!hasLoaded && hasError}
          onDelete={removeGeneration}
        />
      </div>
      <div className={styles.rightColumn}>
        <Tip title={t("common.didYouKnow")} text={t("generationsTip.text")} />
      </div>
    </div>
  );
};
