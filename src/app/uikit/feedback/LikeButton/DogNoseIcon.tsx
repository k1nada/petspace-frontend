interface DogNoseIconProps {
  size?: number;
}

export const DogNoseIcon = ({ size = 16 }: DogNoseIconProps) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 20.5C6.5 20.5 2 17.5 2 12.5C2 7.5 6.5 4 12 4C17.5 4 22 7.5 22 12.5C22 17.5 17.5 20.5 12 20.5Z
           M5.2 12.4C6.1 10.9 9.1 11 10.4 12.7C11.1 13.7 10.2 15 8.8 14.9C7.1 14.7 4.5 13.7 5.2 12.4Z
           M18.8 12.4C17.9 10.9 14.9 11 13.6 12.7C12.9 13.7 13.8 15 15.2 14.9C16.9 14.7 19.5 13.7 18.8 12.4Z"
      />
    </svg>
  );
};
