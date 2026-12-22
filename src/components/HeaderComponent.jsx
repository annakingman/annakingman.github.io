/** Imports for header of website. */
import { useState, useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

/** Component for header of website. */
const HeaderComponent = () => {
    /* Creating navigation of website */
    const navigator = useNavigate()
    /* Creating menu reference for website */
    const menu = useRef(null)

    return (
        <div style={{ margin: 0, width: '100%', backgroundColor: '#212529', position: 'sticky', top: 0, zIndex: 100 }}>
            <header style={{ width: '100%' }}>
                <nav className='navbar navbar-expand-md navbar-dark bg-dark w-100' style={{ padding: '0 100px' }}>
                    <div>
                        <a 
                            className='navbar-brand verdana-regular'
                            style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                        >
                            <h1> Anna Kingman </h1>
                        </a>
                    </div>
                    <div className='collapse navbar-collapse'>
                        <ul className='navbar-nav'>
                            <li className='nav-item'>
                                <NavLink to='/about' className='nav-link'> About </NavLink>
                            </li>
                            <li className='nav-item'>
                                <NavLink to='/work' className='nav-link'> Work </NavLink>
                            </li>
                            <li className='nav-item'>
                                <NavLink to='/resume' className='nav-link'> Resume </NavLink>
                            </li>
                            <li className='nav-item'>
                                <NavLink to='/contact' className='nav-link'> Contact </NavLink>
                            </li>
                        </ul>
                    </div>
                </nav>
            </header>
        </div>
    )
}