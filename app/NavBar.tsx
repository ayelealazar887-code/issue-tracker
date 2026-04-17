import React from 'react'
import Link from 'next/link'
import { IoBugSharp } from "react-icons/io5";

function NavBar() {
const links = [ {label: "Dashboard", href: "/dashboard"},
                {label: "Issues", href: "/issues"},
 ] 

  return (
    <nav className='flex justify-between px-10 items-center h-14 border-b mb-5'>
        <IoBugSharp className='text-2xl' />
        <ul className='flex gap-6'>
            { 
            links.map(link => ( 
                <li><Link key={link.href} href={link.href} className='text-zinc-600 hover:text-black transition-colors'>{link.label}</Link></li>
             ) ) }
        </ul>
    </nav>   
  )
}

export default NavBar
