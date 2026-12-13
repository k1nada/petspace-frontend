import api from "@/config/axios";
import { BreedGuess, Generation } from "@/types";

interface RecognizedBreeds {
  breeds: BreedGuess[];
}

export const generatePuppy = async (
  mom: File,
  dad: File,
  momWeight: number,
): Promise<Generation> => {
  const formData = new FormData();
  formData.append("mom", mom);
  formData.append("dad", dad);
  formData.append("momWeight", String(momWeight));
  const { data } = await api.post<Generation>("/generations", formData);
  return data;
};

export const recognizeBreed = async (photo: File): Promise<BreedGuess[]> => {
  const formData = new FormData();
  formData.append("photo", photo);
  const { data } = await api.post<RecognizedBreeds>(
    "/generations/breed",
    formData,
  );
  return data.breeds;
};

export const getGenerations = async (): Promise<Generation[]> => {
  const { data } = await api.get<Generation[]>("/generations");
  return data;
};

export const deleteGeneration = async (id: string): Promise<void> => {
  await api.delete(`/generations/${id}`);
};
