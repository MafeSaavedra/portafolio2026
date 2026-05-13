import './SectionTitle.css'

function SectionTitle({ title, subtitle, withOrnament = false }) {
  return (
    <header
      className={`section-header${withOrnament ? ' section-header--ornament' : ''}`}
    >
      <p className="section-subtitle">{subtitle}</p>
      {withOrnament ? (
        <div className="section-header__ornament" aria-hidden>
          <span className="section-header__line" />
          <span className="section-header__heart">♥</span>
          <span className="section-header__line" />
        </div>
      ) : null}
      <h2>{title}</h2>
    </header>
  )
}

export default SectionTitle