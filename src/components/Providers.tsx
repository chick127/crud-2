import { Session } from 'inspector/promises'
import { SessionProvider } from 'next-auth/react'
import { Chilanka } from 'next/font/google'
import { Children } from 'react'

export const NextAuthProviders = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return <SessionProvider> {children} </SessionProvider>
}
