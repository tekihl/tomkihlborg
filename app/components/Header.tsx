'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type HeaderProps = {
    /** Sits between the heading and the tab row. */
    welcomeCard?: React.ReactNode
    /** Optional sidebar, which turns into a button at the end of the tab row on narrow windows. */
    sidebar?: React.ReactNode
    /** Small line under the tab row, like "From Wikipedia, the free encyclopedia". Shown on every page. */
    tagline?: string | null
}

export default function Header({ welcomeCard, sidebar, tagline }: HeaderProps) {
    const pathname = usePathname()

    return (
        <>
            <header>
                <h1 className="title-heading">Tom Kihlborg</h1>
            </header>

            {welcomeCard}

            <div className="tab">
                <nav className="tab-links">
                    <Link href="/" className={`tablink ${pathname === '/' ? 'active' : ''}`}>
                        About
                    </Link>
                    <Link
                        href="/portfolio"
                        className={`tablink ${pathname.startsWith('/portfolio') ? 'active' : ''}`}
                    >
                        Portfolio
                    </Link>
                    <Link href="/blog" className={`tablink ${pathname.startsWith('/blog') ? 'active' : ''}`}>
                        Blog
                    </Link>
                </nav>
                {sidebar}
            </div>

            {tagline ? <p className="tagline">{tagline}</p> : null}
        </>
    )
}
