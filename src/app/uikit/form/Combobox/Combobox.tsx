"use client";

import { Input } from "../Input/Input";
import styles from "./Combobox.module.scss";
import { useState } from "react";
import cn from "classnames";
import { FaAngleDown } from "react-icons/fa";
import { useTranslations } from "next-intl";

const MAX_VISIBLE_OPTIONS = 100;

interface ComboboxProps {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  options: string[];
  disabled?: boolean;
}

export const Combobox = ({
  value,
  placeholder,
  onChange,
  options,
  disabled,
}: ComboboxProps) => {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const visibleOptions = open
    ? options
        .filter((o) => o.toLowerCase().includes(value.toLowerCase()))
        .slice(0, MAX_VISIBLE_OPTIONS)
    : [];

  return (
    <div className={styles.wrapper}>
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)} />
      )}
      <div className={styles.inputWrapper}>
        <Input
          appearance="wide"
          value={value ?? ""}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(e.target.value.length > 0);
          }}
        />
        <FaAngleDown
          className={cn(styles.arrowIcon, { [styles.arrowDisabled]: disabled })}
          size={20}
          onClick={() => !disabled && setOpen(!open)}
        />
      </div>
      {open && !disabled && (
        <ul className={styles.dropdown}>
          {visibleOptions.map((o) => (
            <li
              key={o}
              className={styles.option}
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
            >
              {o}
            </li>
          ))}
          {visibleOptions.length === 0 && (
            <li className={styles.empty}>{t("placeholder.nothingFound")}</li>
          )}
        </ul>
      )}
    </div>
  );
};
