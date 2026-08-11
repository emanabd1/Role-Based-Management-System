export default function Logo({ compact = false }) {
  return (
    <div className={`brand-logo ${compact ? "compact" : ""}`} aria-label="Logoipsum">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <span className="brand-name">Logoipsum</span>
    </div>
  );
}
