'use client'

import {useEffect, useRef, useState} from 'react'
import {flushSync} from 'react-dom'

type ArticleSidebarProps = {
    title: string
    children: React.ReactNode
}

/**
 * Wikipedia-style "Tools" sidebar. Starts as a button in the tab row that opens the
 * panel as a dropdown. On wide windows the panel can be moved to the right of the page
 * ("pinned") and hidden again. The layout switch is in sidebar.css.
 */
export default function ArticleSidebar({title, children}: ArticleSidebarProps) {
    const [isPinned, setIsPinned] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const root = useRef<HTMLDivElement>(null)
    const toggle = useRef<HTMLButtonElement>(null)

    // Close the dropdown on Escape or a click outside it
    useEffect(() => {
        if (!isOpen) return

        function onPointerDown(event: PointerEvent) {
            if (!root.current?.contains(event.target as Node)) setIsOpen(false)
        }
        function onKeyDown(event: KeyboardEvent) {
            if (event.key !== 'Escape') return
            setIsOpen(false)
            toggle.current?.focus()
        }

        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('pointerdown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [isOpen])

    function hide() {
        // The toggle must be visible before it can take over focus
        flushSync(() => setIsPinned(false))
        toggle.current?.focus()
    }

    function moveToSidebar() {
        setIsPinned(true)
        setIsOpen(false)
    }

    const classNames = ['sidebar', isPinned && 'sidebar--pinned', isOpen && 'sidebar--open']

    return (
        <div className={classNames.filter(Boolean).join(' ')} ref={root}>
            <button
                type="button"
                className="sidebar-toggle"
                ref={toggle}
                aria-expanded={isOpen}
                aria-controls="sidebar-panel"
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}
            </button>

            <aside className="sidebar-rail" id="sidebar-panel" aria-label={title}>
                <div className="sidebar-panel">
                    <div className="sidebar-header">
                        <p className="sidebar-title">{title}</p>
                        {isPinned ? (
                            <button type="button" className="sidebar-action" onClick={hide}>
                                hide
                            </button>
                        ) : (
                            <button type="button" className="sidebar-action" onClick={moveToSidebar}>
                                move to sidebar
                            </button>
                        )}
                    </div>
                    {children}
                </div>
            </aside>
        </div>
    )
}
