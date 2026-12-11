import { useEffect, useState } from "react"
import styles from '@/Components/team-section/listcontrol.module.css'
import Image from "next/image";

const options = [
    { value: "all", label: "All Categories" },
    { value: "Family Lawyer", label: "Family Lawyer" },
    { value: "Criminal Defense Lawyer", label: "Criminal Defense Lawyer" },
    { value: "Real Estate Lawyer", label: "Real Estate Lawyer" },
    { value: "Corporate Lawyer", label: "Corporate Lawyer" },
    { value: "Intellectual Property Lawyer", label: "Intellectual Property Lawyer" },
];

export default function ListControls({allLawyers, onFilter}) {
    const [search, setSearch] = useState('')
    const [categories, setCategories] = useState('all')
    const [isOpen, setIsOpen] = useState()

    useEffect(() =>{

        const filteredLawyer = allLawyers.filter((l) => {
            const matchesSearch = l.name
            .toLowerCase()
            .includes(search.toLowerCase())

            const matchesCategory =
            categories === 'all' ||
            l.role.includes(categories)

            return matchesSearch && matchesCategory
        })
        
        onFilter(filteredLawyer)

    }, [search, categories, allLawyers, onFilter])

  return (

    <div className="d-flex flex-column flex-sm-row align-items-end align-items-sm-end justify-content-end gap-3">

        <input
            className={`px-3 py-1 text-white bg-transparent ${styles.searchBar}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Search Lawyer'
        />

        <div className="position-relative d-flex flex-column flex-sm-row">

            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`d-flex align-items-center justify-content-between pe-5 ps-2 rounded-1 border-0 text-white ${styles.dropdownBtn}`}
            >
                <span className="text-truncate text-start">
                    {categories === "all" ? "All Categories" : categories}
                </span>

                <Image
                    src={
                        isOpen
                        ? "/svgIcon/aUpIconW.svg"
                        : "/svgIcon/aDownIconW.svg"
                    }
                    alt="arrow"
                    width={20}
                    height={20}
                    className={`position-absolute top-50 translate-middle-y pe-none ${styles.arrowImg}`}
                />
            </button>

            {isOpen && (
                <ul className={`position-absolute w-100 list-unstyled m-0 p-0 shadow rounded-1 overflow-hidden mt-1 ${styles.dropdownList}`}>
                {options.map(({ value, label }) => (
                    <li
                        key={value}
                        onClick={() => {
                            setCategories(value);
                            setIsOpen(false);
                        }}
                        className={`px-3 py-2 ${styles.dropdownItem}`}
                    >

                        {label}

                    </li>
                ))}
                </ul>
            )}

        </div>
    </div>
  
    )

}
