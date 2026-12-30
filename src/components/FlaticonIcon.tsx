export function FlaticonIcon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <i
      className={`fi ${name} inline-flex items-center justify-center leading-none ${className}`}
      aria-hidden="true"
    />
  );
}
