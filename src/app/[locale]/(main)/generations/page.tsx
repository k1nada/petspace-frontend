import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GenerationsLayout } from "@/app/features/generations/GenerationsLayout/GenerationsLayout";

interface GenerationsPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async ({
  params,
}: GenerationsPageProps): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    title: t("metadata.generations.title"),
    description: t("metadata.generations.description"),
  };
};

const GenerationsPage = () => {
  return <GenerationsLayout />;
};

export default GenerationsPage;
