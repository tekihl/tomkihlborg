'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Header() {
    const pathname = usePathname()

    return (
        <>
            <header>
                <h1 className="title-heading">Tom Kihlborg</h1>
            </header>

            <nav className="tab">
                <Link href="/" className={`tablink ${pathname === '/' ? 'active' : ''}`}>
                    About
                </Link>
                <Link href="/blog" className={`tablink ${pathname === '/blog' ? 'active' : ''}`}>
                    Blog
                </Link>
            </nav>
        </>
    )
}
