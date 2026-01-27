'use client'

import Image from 'next/image'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left - Copyright */}
        <div className="text-sm text-muted-foreground">
          <p>© {currentYear} Ebonyi State Signage & Advertisement Agency. All rights reserved.</p>
        </div>

        {/* Right - Powered by Arthurite Integrated */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Powered by</span>
          <a
            href="https://arthurite.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <Image
              src="/images/atr-logo.png"
              alt="Arthurite Integrated Logo"
              width={24}
              height={24}
              className="rounded-full"
            />
            <span className="font-semibold text-foreground text-sm">Arthurite Integrated</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
