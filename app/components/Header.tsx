'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type HeaderProps = {
    /** Sits between the heading and the tab row. */
    welcomeCard?: React.ReactNode
    /** Optional sidebar, which turns into a button at the end of the tab row on narrow windows. */
    sidebar?: React.ReactNode
}

export default function Header({ welcomeCard, sidebar }: HeaderProps) {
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
                    <Link href="/blog" className={`tablink ${pathname === '/blog' ? 'active' : ''}`}>
                        Blog
                    </Link>
                </nav>
                {sidebar}
            </div>
        </>
    )
}
