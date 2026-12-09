"use client";

import styles from "./not-found.module.scss";
import { ButtonLink } from "@/app/uikit/navigation/ButtonLink/ButtonLink";
import { Header } from "@/app/components/Header/Header";
import { ROUTES } from "@/routes/routes";
import { useTranslations } from "next-intl";

const NotFound = () => {
  const t = useTranslations();

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.content}>
        <div className={styles.container}>
          <h1 className={styles.title}>404</h1>
          <p className={styles.text}>{t("notFound.text")}</p>
          <p className={styles.description}>{t("notFound.description")}</p>
          <ButtonLink href={ROUTES.feed} appearance="primary">
            {t("notFound.goBack")}
          </ButtonLink>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
