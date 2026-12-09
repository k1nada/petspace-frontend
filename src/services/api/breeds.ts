import { unstable_cache } from "next/cache";
import api from "@/config/axios";

export const getBreedsClient = (): Promise<string[]> =>
  api.get<string[]>("/breeds").then((res) => res.data);

export const getBreeds = unstable_cache(getBreedsClient, ["get-breeds"], {
  revalidate: 30,
});
