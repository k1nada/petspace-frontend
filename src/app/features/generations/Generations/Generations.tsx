"use client";

import { useTranslations } from "next-intl";
import { Card } from "@/app/uikit/layout/Card/Card";
import { CardTitle } from "@/app/uikit/layout/CardTitle/CardTitle";
import { EmptyState } from "@/app/uikit/feedback/EmptyState/EmptyState";
import { Generation } from "@/types";
import { GenerationCard } from "../GenerationCard/GenerationCard";
import styles from "./Generations.module.scss";

interface GenerationsProps {
  generations: Generation[];
  hasError: boolean;
  onDelete: (id: string) => Promise<void>;
}

export const Generations = ({
  generations,
  hasError,
  onDelete,
}: GenerationsProps) => {
  const t = useTranslations();

  return (
    <Card as="section" className={styles.container}>
      <CardTitle as="h1" count={hasError ? undefined : generations.length}>
        {t("generations.title")}
      </CardTitle>

      {hasError && <EmptyState text={t("generations.loadError")} center />}

      {!hasError && generations.length === 0 && (
        <EmptyState
          title={t("generations.emptyTitle")}
          text={t("generations.emptyText")}
          center
        />
      )}

      {!hasError && generations.length > 0 && (
        <ul className={styles.list}>
          {generations.map((generation) => (
            <li key={generation.id}>
              <GenerationCard generation={generation} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};
