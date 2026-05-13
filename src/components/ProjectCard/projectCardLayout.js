/**
 * Layout fijo de las cards de proyecto (reutilizable).
 * La altura en CSS debe coincidir con --project-card-height en projectCard.tokens.css
 */
export const PROJECT_CARD_HEIGHT_REM = 29.5

export const projectCardLayout = {
  /** Altura uniforme de cada card (promedio cómodo en desktop) */
  heightRem: PROJECT_CARD_HEIGHT_REM,
  /** Texto idéntico al valor CSS para logs / tests */
  heightCss: `${PROJECT_CARD_HEIGHT_REM}rem`,
}
