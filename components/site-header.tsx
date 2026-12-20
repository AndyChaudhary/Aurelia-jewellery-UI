'use client'

import { useState } from 'react'
import { Gem, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'

const links = ['Collections', 'Bridal', 'Gifts', 'Our Story']

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-pill">
        <a href="#top" className="wordmark" aria-label="Aurelia home">AURELIA<Gem size={12} aria-hidden="true" /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link, index) => <a key={link} href={['#collections', '#featured', '#newsletter', '#story'][index]}>{link}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button search-button" aria-label="Search"><Search /></button>
          <button className="icon-button wishlist-button" aria-label="Wishlist"><Heart /></button>
          <button className="icon-button bag-button" aria-label="Shopping bag"><ShoppingBag /><span className="bag-count">0</span></button>
          <button className="icon-button mobile-menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map((link, index) => <a onClick={() => setOpen(false)} key={link} href={['#collections', '#featured', '#newsletter', '#story'][index]}>{link}</a>)}</nav>}
    </header>
  )
}
