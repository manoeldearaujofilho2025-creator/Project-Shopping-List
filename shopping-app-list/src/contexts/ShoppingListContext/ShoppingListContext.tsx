import { createContext, useContext } from "react"
import type { ShoppingListContextType } from "./ShoppingListContext.type"

const initialValueDefaultShoppinList: ShoppingListContextType = {
    items: [],
    savedLists: [],
    addItem: () => null,
    removeItem: () => null,
    saveList: () => null,
}

export const ShoppingListContext = createContext<ShoppingListContextType>(initialValueDefaultShoppinList)

export const useShoppingListContext = (): ShoppingListContextType => {
    return useContext(ShoppingListContext)
}