import api from "@/config/axios";

export const getCountries = (): Promise<string[]> =>
  api.get<string[]>("/countries").then((res) => res.data);

export const getCities = (country: string): Promise<string[]> =>
  api
    .get<string[]>("/countries/cities", { params: { country } })
    .then((res) => res.data);
