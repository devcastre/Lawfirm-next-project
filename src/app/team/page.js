
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import styles from "@/app/team/card.module.css"
import ListControls from '@/Components/team-section/ListControls'

export default function TeamPage() {
  const [lawyers, setLawyers] = useState([])
  const [filteredLawyer, setFilteredLawyer] = useState(null)

  useEffect(() => {
    fetch('/data/team.json')
      .then(res => res.json())
      .then(data => setLawyers(data))
      .catch(error => {
        console.error('Failed to load team data:', error)
        setFilteredLawyer([])
      })
  }, [])

  return (
    <main className='container d-flex flex-column align-items-center m-2 m-md-4'>
      <div className='container d-flex flex-column text-white my-5 mx-1 mx-sm-3 px-lg-5 gap-5'>

        {/* Heading and Search */}
        <div className='row justify-content-between align-items-center gap-sm-0 gap-3'>

          <h1
            className='text-nowrap font-fam col-12 col-lg-3'
            data-aos="fade"
            data-aos-duration="1000"
          >
            Our Team
          </h1>

          <div className='col-12 col-lg-7'>
            <ListControls
              allLawyers={lawyers}
              onFilter={setFilteredLawyer}
            />
          </div>

        </div>

        {/* Team Grid */}
        <div className='row g-3 justify-content-center justify-content-lg-start'>

          {filteredLawyer === null ? (

            /* Loading State */
            <div
              className='col-12 d-flex flex-column align-items-center justify-content-center text-center'
              style={{ minHeight: '40dvh' }}
            >
              <div className='spinner-border text-light mb-3' role='status'>
                <span className='visually-hidden'>Loading...</span>
              </div>

              <p className='text-white-50 mb-0'>
                Loading our team...
              </p>
            </div>

          ) : filteredLawyer.length > 0 ? (

            /* Lawyer Cards */
            filteredLawyer.map((lawyer, index) => (
              <div
                key={lawyer.id}
                className="col-6 col-md-4 col-lg-3"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <Link href={`/team/${lawyer.id}`} className="text-decoration-none">
                  <div className={`card w-100 border-0 position-relative overflow-hidden ${styles.cardContainer}`}>

                    <Image
                      src={lawyer.img}
                      alt={lawyer.name}
                      width={375}
                      height={450}
                      className={`card-img-top ${styles.cardImg}`}
                    />

                    <div className="card-body position-absolute bottom-0 w-100 text-white">
                      <h5 className='fs-6 fs-md-5'>{lawyer.name}</h5>
                      <p className='mb-0'>{lawyer.role}</p>
                    </div>

                  </div>
                </Link>
              </div>
            ))

          ) : (

            /* Empty State */
            <div
              className='col-12 d-flex flex-column align-items-center justify-content-center text-center px-3 py-5'
              style={{ minHeight: '40dvh' }}
              data-aos="fade"
            >

              {/* Search Icon */}
              <div
                className='d-flex align-items-center justify-content-center rounded-circle mb-4 border border-secondary'
                style={{
                  width: '80px',
                  height: '80px',
                  background: 'rgba(255,255,255,0.06)',
                }}
              >
                <div
                  className='position-relative'
                  style={{
                    width: '25px',
                    height: '25px',
                    border: '3px solid rgba(255,255,255,0.65)',
                    borderRadius: '50%',
                  }}
                >
                  <div
                    className='position-absolute bg-secondary rounded-pill'
                    style={{
                      width: '12px',
                      height: '3px',
                      right: '-9px',
                      bottom: '-5px',
                      transform: 'rotate(45deg)',
                    }}
                  />
                </div>
              </div>

              <h4 className='fw-semibold mb-2'>
                No lawyers found
              </h4>

              <p
                className='text-white-50 mb-0'
                style={{ maxWidth: '350px' }}
              >
                We couldn't find any team members matching your search.
                Try using a different keyword or adjusting your filters.
              </p>

            </div>

          )}

        </div>
      </div>
    </main>
  )
}
