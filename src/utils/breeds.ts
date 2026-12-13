import { BreedGuess } from "@/types";

const PERCENT = 100;
// Below this the top breed is too unsure, which usually means a mixed breed
const MIN_CONFIDENCE = 0.5;

export const toPercent = (confidence: number) =>
  Math.round(confidence * PERCENT);

export const isBreedRecognized = (breeds: BreedGuess[]) =>
  breeds.length > 0 && breeds[0].confidence >= MIN_CONFIDENCE;

export const getBreedName = (guess: BreedGuess, locale: string) =>
  locale === "pl" && guess.namePl ? guess.namePl : guess.breed;

export const formatBreedGuesses = (breeds: BreedGuess[], locale: string) =>
  breeds
    .map(
      (guess) =>
        `${getBreedName(guess, locale)} ${toPercent(guess.confidence)}%`,
    )
    .join(", ");
