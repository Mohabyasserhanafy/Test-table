import { createContext } from "react"

export const GlobalStore = createContext()

const MainStore = ({ children }) => {

    const data = {}

  return (
   <GlobalStore.Provider value={data}>
    {children}
   </GlobalStore.Provider>
  )
}

export default MainStore