"use client";

import styles from "./error.module.scss";
import { Button } from "@/app/uikit/form/Button/Button";
import { ButtonLink } from "@/app/uikit/navigation/ButtonLink/ButtonLink";
import { Header } from "@/app/components/Header/Header";
import { ROUTES } from "@/routes/routes";
import { useTranslations } from "next-intl";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ reset }: ErrorPageProps) => {
  const t = useTranslations();

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.content}>
        <div className={styles.container}>
          <h1 className={styles.title}>500</h1>
          <p className={styles.text}>{t("serverError.text")}</p>
          <p className={styles.description}>{t("serverError.description")}</p>
          <div className={styles.actions}>
            <Button appearance="tertiary" onClick={reset}>
              {t("serverError.tryAgain")}
            </Button>
            <ButtonLink href={ROUTES.feed} appearance="primary">
              {t("serverError.goBack")}
            </ButtonLink>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ErrorPage;
