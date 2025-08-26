import React from 'react'
import { NavLink } from 'react-router-dom'
import FormState, {handleTheme} from '../component/StateManagement/FormState'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark,faSignInAlt } from '@fortawesome/free-solid-svg-icons';
import { height, width } from '@fortawesome/free-regular-svg-icons/faAddressBook';


const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg sticky-top">
            <div className="container-fluid ">
                <NavLink className="navbar-brand" to="/" style={{ color: 'white' }}>StreamSphere</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex align-items-center">
                        
                        <li className="nav-item">
                            <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">Contact</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/price">Pricing</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">Movies</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/webseries">WebSeries</NavLink>
                        </li>
                        
                        
                    </ul>
                    <FormState/>    
                    <ul className="navbar-nav ms-auto d-flex flex-row gap-3">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/signin"><FontAwesomeIcon icon={faSignInAlt} style={{ color: ' #348cff', fontSize: '30px' }}/></NavLink>
                        </li>
                         <li className="nav-item">
                            <NavLink className="nav-link" to="/watchlist"><FontAwesomeIcon icon={faBookmark} style={{fontSize:'25px'}} /></NavLink>
                        </li>
                    </ul>
                    
                </div>
            </div>
        </nav>
    )
}

export default Navbar