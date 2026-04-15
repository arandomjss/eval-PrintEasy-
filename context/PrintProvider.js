import React, { createContext, useContext, useReducer, useMemo } from 'react'
import printReducer, { initialState } from '../reducers/printReducer'

const PrintContext = createContext(null)

export function PrintProvider({ children }) {
  const [state, dispatch] = useReducer(printReducer, initialState)

  const filesWithEffective = useMemo(() => {
    return state.files.map((file) => {
      const global = state.global
      const copies = file.overrides.copies !== null && file.overrides.copies !== undefined ? file.overrides.copies : global.copies
      const sides = file.overrides.sides !== null && file.overrides.sides !== undefined ? file.overrides.sides : global.sides

      const effectiveCopies = Number(copies)
      const effectiveSides = sides

      const duplexInvalid = effectiveSides === 'double' && (file.originalPages * effectiveCopies) < 2

      return {
        ...file,
        effectiveCopies,
        effectiveSides,
        validation: duplexInvalid
          ? { duplexError: true, message: 'Insufficient pages. Add more pages or increase copies to enable Double Sided printing.' }
          : null,
      }
    })
  }, [state])

  return <PrintContext.Provider value={{ state, dispatch, filesWithEffective }}>{children}</PrintContext.Provider>
}

export function usePrint() {
  const ctx = useContext(PrintContext)
  if (!ctx) throw new Error('usePrint must be used within PrintProvider')
  return ctx
}
