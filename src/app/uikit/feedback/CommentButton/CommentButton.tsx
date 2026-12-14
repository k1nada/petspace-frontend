import { Button } from "@/app/uikit/form/Button/Button";
import cn from "classnames";
import styles from "./CommentButton.module.scss";
import { PawCommentIcon } from "./PawCommentIcon";

interface CommentButtonProps {
  count: number;
  onClick: () => void;
  className?: string;
}

export const CommentButton = ({
  count,
  onClick,
  className,
}: CommentButtonProps) => {
  const showCount = count > 0;

  return (
    <Button
      appearance="minimal"
      className={cn(className, styles.comment)}
      onClick={onClick}
    >
      <PawCommentIcon size={18} />
      {showCount && <span className={styles.count}>{count}</span>}
    </Button>
  );
};
