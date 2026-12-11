// Símbolo oficial (brand book): D com janela 9:16 + ponto REC âmbar
export function Symbol({ size = 40, dot = '#FF5B1F', className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd"
        d="M16 8H50A42 42 0 0 1 50 92H16Z M36 30H58.5V70H36Z M74 21.5a4.5 4.5 0 1 0 .01 0Z" />
      <circle className="rec" cx="74" cy="26" r="4.5" fill={dot} />
    </svg>
  )
}

export function Lockup({ size = 34 }) {
  return (
    <span className="lockup">
      <Symbol size={size} />
      <b>DAVI <i>films</i></b>
    </span>
  )
}
