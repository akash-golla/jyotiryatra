export default function BrandEmblem({ className = "" }) {
  return (
    <img
      className={`brand-emblem ${className}`.trim()}
      src="/logo-emblem.svg"
      alt=""
      aria-hidden="true"
      width="56"
      height="56"
    />
  );
}
