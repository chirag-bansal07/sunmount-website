// "Patented Design" badge, shown beside SunMount's patented parts (see data/patents.js).
// `solid` gives it a dark fill, for when it sits on the orange gradient of a selected button.
export default function PatentBadge({ solid = false, className = '' }) {
  return (
    <span className={`patent-badge${solid ? ' patent-badge--solid' : ''}${className ? ` ${className}` : ''}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
      Patented Design
    </span>
  )
}
