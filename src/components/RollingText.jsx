export default function RollingText({ children, className = '' }) {
  return (
    <span className={`roll-text ${className}`}>
      <span className="roll-text-inner">{children}</span>
      <span className="roll-text-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
