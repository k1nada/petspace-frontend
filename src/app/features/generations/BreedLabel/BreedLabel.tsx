import { useLocale, useTranslations } from "next-intl";
import { BreedGuess } from "@/types";
import { getBreedName, isBreedRecognized, toPercent } from "@/utils/breeds";

interface BreedLabelProps {
  breeds: BreedGuess[];
  className?: string;
}

export const BreedLabel = ({ breeds, className }: BreedLabelProps) => {
  const t = useTranslations();
  const locale = useLocale();

  if (breeds.length === 0) return null;

  if (!isBreedRecognized(breeds)) {
    return <span className={className}>{t("generatePuppy.breedUnknown")}</span>;
  }

  return (
    <span className={className}>
      {t("generatePuppy.breedGuess", {
        breed: getBreedName(breeds[0], locale),
        percent: toPercent(breeds[0].confidence),
      })}
    </span>
  );
};
