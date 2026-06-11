import React from 'react'

const NavBar = (props) => {
    const firmName = localStorage.getItem('firmName')
  return (
    <div className= "navBar">
        <div className="company">
            Vendor Dashboard
        </div>
        
        <div className="firmName">
            <h4>{firmName}</h4>
        </div>
        <div className="userauth">
            {props.showLogout ? <> 
            <span onClick={props.logoutHandler} className="logout" onClick={props.logoutHandler}>
                Logout
            </span> </> 
            : 
                <>
                <span className="login" onClick={props.showLoginHandler}>
                Login
            </span>
            <span> / </span>
            <span className="signup" onClick={props.showRegisterHandler}>
                SignUp
            </span>
            </>}
        </div>
    </div>
  )
}

export default NavBar
