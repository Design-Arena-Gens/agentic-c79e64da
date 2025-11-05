export const metadata = {
  title: 'СТРЕЛКОМ - Управление стрелковыми тирами',
  description: 'Профессиональное управление стрелковыми тирами по всей России',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
