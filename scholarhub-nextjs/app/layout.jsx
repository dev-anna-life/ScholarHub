import { GoogleOAuthProvider } from '@react-oauth/google'
import ClientLayout from './ClientLayout'
import './globals.css'

export const metadata = {
  title: 'ScholarHub | Academic & Research Network',
  description: 'Academic Discovery, Research & Peer Mentorship',
  icons: {
    icon: '/scholarhub-logo.svg?v=2',
    shortcut: '/scholarhub-logo.svg?v=2',
    apple: '/scholarhub-logo.svg?v=2',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://js.paystack.co/v1/inline.js" async />
        <script src="https://checkout.flutterwave.com/v3.js" async />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('darkMode') === 'true') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body>
        <GoogleOAuthProvider clientId="513890880200-6ndbr026fbjdesrn0j3lippsu2map8rg.apps.googleusercontent.com">
          <ClientLayout>
            {children}
          </ClientLayout>
        </GoogleOAuthProvider>
      </body>
    </html>
  )
}
