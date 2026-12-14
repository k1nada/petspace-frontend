interface PawCommentIconProps {
  size?: number;
}

export const PawCommentIcon = ({ size = 16 }: PawCommentIconProps) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 3C6.5 3 2 6.6 2 11C2 13.4 3.3 15.5 5.4 17L4.5 21L9 18.6C9.9 18.9 10.9 19 12 19C17.5 19 22 15.4 22 11C22 6.6 17.5 3 12 3Z
           M12 11.2C10.3 11.2 8.6 13 8.6 14.3C8.6 15.3 9.4 15.7 10.3 15.7C11 15.7 11.4 15.3 12 15.3C12.6 15.3 13 15.7 13.7 15.7C14.6 15.7 15.4 15.3 15.4 14.3C15.4 13 13.7 11.2 12 11.2Z
           M7.3 10.4A1 1 0 1 0 9.3 10.4A1 1 0 1 0 7.3 10.4Z
           M9.5 8.1A1.1 1.1 0 1 0 11.7 8.1A1.1 1.1 0 1 0 9.5 8.1Z
           M12.3 8.1A1.1 1.1 0 1 0 14.5 8.1A1.1 1.1 0 1 0 12.3 8.1Z
           M14.7 10.4A1 1 0 1 0 16.7 10.4A1 1 0 1 0 14.7 10.4Z"
      />
    </svg>
  );
};
