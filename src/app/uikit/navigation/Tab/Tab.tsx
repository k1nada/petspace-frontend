"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/app/uikit/form/Button/Button";
import styles from "./Tab.module.scss";

interface TabProps {
  label: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
  dataCy?: string;
}

export const Tab = ({ label, count, isActive, onClick, dataCy }: TabProps) => {
  const tabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isActive) {
      tabRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }, [isActive]);

  return (
    <Button
      ref={tabRef}
      appearance="minimal"
      className={isActive ? styles.tabActive : styles.tab}
      onClick={onClick}
      data-cy={dataCy}
    >
      <span className={styles.title}>{label}</span>
      <span className={styles.count}>{count}</span>
    </Button>
  );
};
