import { React } from 'react'
import './globals.css'

import Footer from '@/components/Footer'

export default function RootLayout(
  { children, authmodal } : { children : React.ReactNode, authmodal : React.ReactNode }
) {
  return (
    <html lang="en">
          <body className="bg-gray-50">
              { children }
              { authmodal }
              
          </body>
    </html>
  )
}
