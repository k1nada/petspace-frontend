import { ComponentProps } from "react";
import styles from "./ButtonLink.module.scss";
import { Link } from "@/i18n/navigation";
import cn from "classnames";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  appearance: "primary" | "secondary";
}

export const ButtonLink = ({
  appearance,
  className,
  children,
  ...rest
}: ButtonLinkProps) => {
  return (
    <Link
      {...rest}
      className={cn(styles.default, className, {
        [styles.primary]: appearance === "primary",
        [styles.secondary]: appearance === "secondary",
      })}
    >
      {children}
    </Link>
  );
};
