import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'

export default function Header() {
    const [toggleMenu, setToggleMenu] = useState(false);
    const handleLinkClick = () => {setToggleMenu(false);}


    return <header className="flex justify-between px-5 py-2 bg-secondary">
        <a className="font-black text-black" href="#">Fathima Marjana</a>
        <nav className="hidden md:block">
            <ul className="flex text-white">
                <li><a href="/">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#Projects">Projects</a></li>
                <li><a href="#Resume">Resume</a></li>
                <li><a href="#Contact">Contact</a></li>
            </ul>
        </nav>
        {toggleMenu && <nav className="block md:hidden">
            <ul className="flex flex-col text-white mobile-nav">
                <li><a href="#home"onClick={handleLinkClick}>Home</a></li>
                <li><a href="#about"onClick={handleLinkClick}>About</a></li>
                <li><a href="#Projects"onClick={handleLinkClick}>Projects</a></li>
                <li><a href="#Resume"onClick={handleLinkClick}>Resume</a></li>
                <li><a href="#Contact"onClick={handleLinkClick}>Contact</a></li>
            </ul>
        </nav>}
        <button onClick={() => setToggleMenu(!toggleMenu)} className='block md:hidden'><Bars3Icon className='text-white h-5'/></button>
        
    </header>

}