'use client';

import { Button } from '@/components/ui/button'
import { useUIStyle } from '@/contexts/ui-style-context'
import { Monitor, Grid3X3 } from 'lucide-react'

export function StyleToggle() {
    const { uiStyle, setUIStyle } = useUIStyle()

    return (
        <div className="fixed top-4 right-4 z-50 flex gap-2">
            <Button
                variant={uiStyle === 'normal' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setUIStyle('normal')}
                uiStyle={uiStyle}
                className="flex items-center gap-2"
            >
                <Monitor className="h-4 w-4" />
                Normal
            </Button>
            <Button
                variant={uiStyle === 'pixel' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setUIStyle('pixel')}
                uiStyle={uiStyle}
                className="flex items-center gap-2"
            >
                <Grid3X3 className="h-4 w-4" />
                Pixel
            </Button>
        </div>
    )
}