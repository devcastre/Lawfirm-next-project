'use client'


import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react';


import styles from "@/app/team/card.module.css"
import ListControls from '@/Components/team-section/ListControls';


export default function TeamPage() {
  const [lawyers, setLawyers] = useState([]);
  const [filteredLawyer, setFilteredLawyer] = useState([])

  useEffect(() => {
    fetch('/data/team.json')
      .then(res => res.json())
      .then(setLawyers);
  }, []);

  
  return (
    <main className='container d-flex flex-column align-items-center m-2 m-md-4'>
      <div className='container d-flex flex-column text-white my-5 mx-1 mx-sm-3 px-lg-5 gap-5'>
        <div className='row justify-content-between align-items-center gap-sm-0 gap-3'>

          <h1 className='text-nowrap font-fam col-12 col-lg-3' data-aos="fade" data-aos-duration="1000">Our Team</h1>
          <div className='col-12 col-lg-7'>
            <ListControls 
              allLawyers={lawyers}
              onFilter={setFilteredLawyer}
            />            
          </div>
        </div>
        
        <div className='row g-3 justify-content-center justify-content-lg-start'>
          {filteredLawyer.map((lawyer, index) => (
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
                    <p>{lawyer.role}</p>
                  </div>
                </div>
              </Link>

            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
