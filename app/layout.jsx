import './globals.css'

export const metadata = {
  title: 'Client Dashboard - WellnessZ',
  description: 'A simple client dashboard interface',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

