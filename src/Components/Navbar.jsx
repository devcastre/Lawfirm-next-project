'use client'


import Link from 'next/link';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { navLinks } from '@/config/links';

import styles from '../styles/navBar.module.css'





export const Navbar = () => {
    
    const pathName = usePathname();

    useEffect(() => {
      const closeNavbar = async () => {
        
        const { default: Collapse } = await import(
          'bootstrap/js/dist/collapse'
        )

        const navbar = document.getElementById('navbarNav')

        if (navbar) {
          const collapse = Collapse.getInstance(navbar)

          if (collapse) {
            collapse.hide()
          }
        }
      }

      closeNavbar()
    }, [pathName])


  return (

    <nav className={`w-100 sticky-top navbar navbar-expand-lg navbar-dark shadow-sm px-1 px-md-4 ${styles.navCont}`}>
      <div className="w-100 container-fluid">
        <Link className="navbar-brand fw-bold text-white font-fam mt-lg-4" href="/">
          LawfulFill
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse mt-3" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3 gap-lg-4">
            {navLinks.map((link) => {
              const isActive = pathName === link.href;

              return (
                <li key={link.href} className="nav-item ">
                  <Link
                    href={link.href}
                    className={`nav-link ${styles.navAnim} text-white ${isActive ? `${styles.activeLink}` : ""}`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>        
    </nav>
  )
}
