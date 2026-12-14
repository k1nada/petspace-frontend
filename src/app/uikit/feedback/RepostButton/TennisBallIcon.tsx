interface TennisBallIconProps {
  size?: number;
}

export const TennisBallIcon = ({ size = 16 }: TennisBallIconProps) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M2.5 12A9.5 9.5 0 1 0 21.5 12A9.5 9.5 0 1 0 2.5 12Z
           M4.7 6.3C7.6 8.9 7.6 15.1 4.7 17.7L5.6 18.6C8.9 15.7 8.9 8.3 5.6 5.4Z
           M19.3 6.3C16.4 8.9 16.4 15.1 19.3 17.7L18.4 18.6C15.1 15.7 15.1 8.3 18.4 5.4Z"
      />
    </svg>
  );
};
