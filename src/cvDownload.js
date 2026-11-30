import cvPdfUrl from './assets/CV_Mafe_Saavedra_FullStack_2027.pdf'

export const CV_FILENAME = 'CV_Mafe_Saavedra_FullStack_2027.pdf'
export const CV_PDF_URL = cvPdfUrl

export function downloadPdf(url, filename) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

export function downloadCvFile() {
  downloadPdf(CV_PDF_URL, CV_FILENAME)
}
