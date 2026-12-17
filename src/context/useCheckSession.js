import { createContext, useContext } from 'react'

export const CheckSessionContext = createContext(null)

export function useCheckSession() {
  const context = useContext(CheckSessionContext)
  if (!context) {
    throw new Error('useCheckSession must be used inside CheckSessionProvider')
  }
  return context
}
