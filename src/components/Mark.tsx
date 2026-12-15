export function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand-mark ${small ? "small" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 32 28">
        <path
          d="M2 25V3h5l9 11L25 3h5v22h-6V12l-8 10L8 12v13z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
