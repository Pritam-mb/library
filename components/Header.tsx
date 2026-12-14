import { BookOpen } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import ThemeToggle from '@/components/ThemeToggle'

function Header() {
  return (
    <header className="flex w-full items-center justify-between gap-5 border-b border-border/60 py-6">
      <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <BookOpen className="size-5" />
        </span>
        <span>Bookwise</span>
      </Link>
      <div className="flex items-center gap-6">
        <nav aria-label="Main navigation">
          <ul className="flex flex-row items-center gap-6">
            <li>
              <Link href="/books" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Books
              </Link>
            </li>
            <li>
              <Link href="/authors" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Authors
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Reviews
              </Link>
            </li>
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

export default Header
