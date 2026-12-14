// Thin rule, dot and small caption that opens each section.
export default function Label({ children, className = '' }) {
  return (
    <div className={`label ${className}`}>
      <span className="label-dot" />
      <span>{children}</span>
    </div>
  );
}
