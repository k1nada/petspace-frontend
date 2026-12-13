"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { FaTrash } from "react-icons/fa";
import { Modal } from "@/app/uikit/overlays/Modal/Modal";
import { ConfirmModal } from "@/app/uikit/overlays/ConfirmModal/ConfirmModal";
import { IconButton } from "@/app/uikit/form/IconButton/IconButton";
import { Generation } from "@/types";
import {
  formatBreedGuesses,
  isBreedRecognized,
  toPercent,
} from "@/utils/breeds";
import { BreedLabel } from "../BreedLabel/BreedLabel";
import { formatDate } from "@/utils/dateFormatters";
import styles from "./GenerationCard.module.scss";

export const PARENT_SIZE = 96;
export const PUPPY_SIZE = 160;
const FULL_SIZE = 512;

interface GenerationCardProps {
  generation: Generation;
  onDelete: (id: string) => Promise<void>;
}

export const GenerationCard = ({
  generation,
  onDelete,
}: GenerationCardProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const [isFullSizeOpen, setIsFullSizeOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { mom, dad, puppy } = generation;
  const momPercent = toPercent(generation.momWeight);
  const dadPercent = toPercent(1 - generation.momWeight);
  const puppyBreeds = isBreedRecognized(puppy.breeds)
    ? t("familyTree.looksLike", {
        breeds: formatBreedGuesses(puppy.breeds, locale),
      })
    : t("generatePuppy.breedUnknown");

  const confirmDelete = async () => {
    await onDelete(generation.id);
    setIsDeleteOpen(false);
  };

  return (
    <article className={styles.card}>
      <div className={styles.images}>
        <div className={styles.parent}>
          <Image
            src={mom.url}
            alt={t("generatePuppy.mom")}
            width={PARENT_SIZE}
            height={PARENT_SIZE}
            className={styles.image}
          />
          <span className={styles.label}>{t("generatePuppy.mom")}</span>
          <BreedLabel breeds={mom.breeds} className={styles.breed} />
        </div>

        <div className={styles.parent}>
          <Image
            src={dad.url}
            alt={t("generatePuppy.dad")}
            width={PARENT_SIZE}
            height={PARENT_SIZE}
            className={styles.image}
          />
          <span className={styles.label}>{t("generatePuppy.dad")}</span>
          <BreedLabel breeds={dad.breeds} className={styles.breed} />
        </div>

        <button
          type="button"
          className={styles.puppyButton}
          onClick={() => setIsFullSizeOpen(true)}
          title={t("generations.openFullSize")}
        >
          <Image
            src={puppy.url}
            alt={t("generations.puppyAlt")}
            width={PUPPY_SIZE}
            height={PUPPY_SIZE}
            className={styles.image}
          />
        </button>
      </div>

      <div className={styles.info}>
        <span>
          {t("generatePuppy.resemblance", {
            mom: momPercent,
            dad: dadPercent,
          })}
        </span>
        {puppy.breeds.length > 0 && <span>{puppyBreeds}</span>}
        <span className={styles.date}>
          {formatDate(generation.createdAt, locale)}
        </span>
      </div>

      <div className={styles.actions}>
        <IconButton
          icon={<FaTrash />}
          label={t("common.delete")}
          onClick={() => setIsDeleteOpen(true)}
        />
      </div>

      <Modal
        isOpen={isFullSizeOpen}
        onClose={() => setIsFullSizeOpen(false)}
        className={styles.fullSizeModal}
      >
        <Image
          src={puppy.url}
          alt={t("generations.puppyAlt")}
          width={FULL_SIZE}
          height={FULL_SIZE}
          className={styles.fullSizeImage}
        />
      </Modal>

      <ConfirmModal
        isOpen={isDeleteOpen}
        title={t("generations.deleteTitle")}
        description={t("generations.deleteDescription")}
        onConfirm={confirmDelete}
        onClose={() => setIsDeleteOpen(false)}
      />
    </article>
  );
};
