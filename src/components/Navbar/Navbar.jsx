import React, { useState } from 'react'
import './navbar.css'
import logo from '../../assets/logo (1).svg'
import { Link } from 'react-router-dom'


const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('Inicio');

    const [searchOpen, setSearchOpen] = useState(false);

    const toggleSearch = () => {
        setSearchOpen(!searchOpen)
    }

    const toggleMenu = () => setMenuOpen(!menuOpen)

    const handleLinkClick = (link) => {
        setActiveLink(link)
        setMenuOpen(false)
    }

  return (
    <header className='header'>
        <nav className='navbar container'>
            <div className='nav-icons'>
                <i class="fa-brands fa-facebook"></i>
                <i class="fa-brands fa-twitter"></i>
                <i class="fa-brands fa-twitch"></i>
                <i class="fa-brands fa-discord"></i>
            </div>

            <div className='nav-logo'>
                <img src={logo} alt="" />
            </div>

            <div className='nav-menu'>
                <div className='menu-icons'>
                    <Link to='/login'>
                        <i class="fa-solid fa-user"></i>
                    </Link>
                    <i class="fa-solid fa-magnifying-glass"
                        onClick={toggleSearch}
                        style={{ cursor: 'pointer' }}
                    ></i>
                </div>

                <div className='menu-toggle' onClick={toggleMenu}>
                    {menuOpen ? (
                        <i className="fa-solid fa-xmark"></i>
                    ) : (
                        <i className="fa-solid fa-bars"></i>
                    )}
                </div>

            </div>
        </nav>

        <hr />
        
        {/* input search */}
        {searchOpen && (
        <div className="search-box">
            <input 
                type="text" 
                placeholder="Pesquisar..."
                className="search-input"
            />
        </div>
        )}

        
        {/* menu */}

        <div className={`menu ${menuOpen ? 'active' : ''}`}>
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <li>
                    <a href="#inicio" className={activeLink === 'INICIO' ? 'active' : ''} 
                    onClick={() =>handleLinkClick('INICIO')}>
                        INICIO
                    </a>
                </li>
                <li>
                    <a href="#categorias" className={activeLink === 'CATEGORIAS' ? 'active' : ''} 
                    onClick={() =>handleLinkClick('CATEGORIAS')}>
                        CATEGORIAS
                    </a>
                </li>
                <li>
                    <a href="#sobre" className={activeLink === 'SOBRE' ? 'active' : ''} 
                    onClick={() =>handleLinkClick('SOBRE')}>
                        SOBRE
                    </a>
                </li>
                <li>
                    <a href="#contato" className={activeLink === 'CONTATO' ? 'active' : ''} 
                    onClick={() =>handleLinkClick('CONTATO')}>
                        CONTATO
                    </a>
                </li>

            </ul>
        </div>
    </header>
  )
}

export default Navbar