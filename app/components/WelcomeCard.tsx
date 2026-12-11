'use client'

import {useState} from 'react'
import type {WelcomeCardData} from '@/sanity/lib/queries'

/**
 * Card between the heading and the tab row, which expands downwards shortly after the
 * site loads. The animation is in welcome-card.css.
 */
export default function WelcomeCard({card}: {card: WelcomeCardData}) {
    const [isOpen, setIsOpen] = useState(true)

    if (!card?.enabled || !isOpen) return null

    const isWebLink = /^https?:/.test(card.buttonUrl ?? '')

    return (
        <aside className="welcome-card" aria-label={card.title}>
            <div className="welcome-card-expand">
                <div className="welcome-card-clip">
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
                </div>
            </div>
        </aside>
    )
}
