'use client'

import {useRef, useState, type PointerEvent} from 'react'
import type {WelcomeCardData} from '@/sanity/lib/queries'

/** How much of the card must stay inside the window while dragging. */
const MIN_VISIBLE = 60

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** Card that flies in when the site loads. Can be dragged around and closed. */
export default function WelcomeCard({card}: {card: WelcomeCardData}) {
    const [isOpen, setIsOpen] = useState(true)
    const [offset, setOffset] = useState({x: 0, y: 0})
    const drag = useRef<{
        startX: number
        startY: number
        offset: {x: number; y: number}
        rect: DOMRect
    } | null>(null)

    if (!card?.enabled || !isOpen) return null

    function startDrag(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0) return
        // On phones the card is part of the page (see welcome-card.css), so touches should scroll
        if (getComputedStyle(event.currentTarget).position !== 'fixed') return
        if ((event.target as Element).closest('a, button')) return

        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = {
            startX: event.clientX,
            startY: event.clientY,
            offset,
            rect: event.currentTarget.getBoundingClientRect(),
        }
    }

    function moveDrag(event: PointerEvent<HTMLElement>) {
        if (!drag.current) return
        const {startX, startY, offset: start, rect} = drag.current

        // Keep the close button's bar reachable: never above the top, never fully off-screen
        const dx = clamp(
            event.clientX - startX,
            MIN_VISIBLE - rect.right,
            window.innerWidth - MIN_VISIBLE - rect.left
        )
        const dy = clamp(
            event.clientY - startY,
            -rect.top,
            window.innerHeight - MIN_VISIBLE - rect.top
        )
        setOffset({x: start.x + dx, y: start.y + dy})
    }

    function endDrag() {
        drag.current = null
    }

    const isWebLink = /^https?:/.test(card.buttonUrl ?? '')

    return (
        <aside
            className="welcome-card"
            aria-label={card.title}
            style={{transform: `translate(${offset.x}px, ${offset.y}px)`}}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
        >
            <div className="welcome-card-inner">
                <div className="welcome-card-header">
                    <button
                        type="button"
                        className="welcome-card-close"
                        aria-label="Close"
                        onClick={() => setIsOpen(false)}
                    />
                    <p className="welcome-card-title">{card.title}</p>
                </div>

                {card.message ? (
                    <div className="welcome-card-message">
                        <img src="/images/info-icon.png" alt="" width={23} height={23} />
                        <p>{card.message}</p>
                    </div>
                ) : null}

                {card.animationUrl ? (
                    // The original file, not a resized copy, so animations always play
                    <img
                        className="welcome-card-animation"
                        src={card.animationUrl}
                        alt={card.animationAlt ?? ''}
                        width={card.animationSize?.width}
                        height={card.animationSize?.height}
                        draggable={false}
                    />
                ) : null}

                {card.buttonLabel && card.buttonUrl ? (
                    <a
                        className="welcome-card-button"
                        href={card.buttonUrl}
                        {...(isWebLink ? {target: '_blank', rel: 'noreferrer'} : {})}
                    >
                        {card.buttonLabel}
                    </a>
                ) : null}
            </div>
        </aside>
    )
}
