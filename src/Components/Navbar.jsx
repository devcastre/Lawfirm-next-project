'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { navLinks } from '@/config/links'

import styles from '@/Components/navBar.module.css'

export const Navbar = () => {
  const pathName = usePathname()
  const [isOpen, setIsOpen] = useState(false)


  useEffect(() => {
    setIsOpen(false)
  }, [pathName])

  return (
    <nav className={`w-100 sticky-top navbar navbar-expand-lg navbar-dark shadow-sm px-1 px-md-4 ${styles.navCont}`}>
      <div className="w-100 container-fluid d-flex flex-row align-items-center p-2">
        <Link className="navbar-brand fw-bold text-white font-fam" href="/">
          LawfulFill
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3 gap-lg-4">
            {navLinks.map((link) => {
              const isActive = pathName === link.href

              return (
                <li key={link.href} className="nav-item">
                  <Link
                    href={link.href}
                    className={`nav-link ${styles.navAnim} text-white ${isActive ? styles.activeLink : ''}`}
                  >
                    {link.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}