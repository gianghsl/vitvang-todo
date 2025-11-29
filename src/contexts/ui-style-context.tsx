'use client';

import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

type UIStyle = 'normal' | 'pixel'

interface UIStyleContextType {
    uiStyle: UIStyle
    setUIStyle: (style: UIStyle) => void
}

const UIStyleContext = createContext<UIStyleContextType | undefined>(undefined)

export function UIStyleProvider({ children }: { children: ReactNode }) {
    const [uiStyle, setUIStyle] = useState<UIStyle>("pixel")

    return (
        <UIStyleContext.Provider value={{ uiStyle, setUIStyle }}>
            {children}
        </UIStyleContext.Provider>
    )
}

export function useUIStyle() {
    const context = useContext(UIStyleContext)
    if (context === undefined) {
        throw new Error('useUIStyle must be used within a UIStyleProvider')
    }
    return context
}