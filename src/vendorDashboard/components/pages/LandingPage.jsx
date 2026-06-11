import React from 'react'
import NavBar from '../NavBar'
import SideBar from '../SideBar'
import VendorRegister from '../forms/VendorRegister'
import VendorLogin from '../forms/VendorLogin'
import AddFirm from '../forms/AddFirm'
import AddProduct from '../forms/AddProduct'
import WelcomePage from './WelcomePage'
import AllProducts from '../AllProducts'
import { useState } from 'react'
import { useEffect } from 'react'

const LandingPage = () => {
    const [showLogin, setShowLogin] = React.useState(false)
    const [showRegister, setShowRegister] = React.useState(false)
    const [showAddFirm, setShowAddFirm] = React.useState(false)
    const [showAddProduct, setShowAddProduct] = React.useState(false)
    const [showWelcome, setShowWelcome] = React.useState(true)
    const [showAllProducts, setShowAllProducts] = React.useState(false)
    const [showLogout, setShowLogout] = React.useState(false)
    const [showAddFirmButton, setShowAddFirmButton] = React.useState(true)

    useEffect(() => {
        const token = localStorage.getItem('loginToken')
        console.log("Token on landing page load:", token)
        if (token) {
            setShowLogout(true)
        }
    }, [])
    useEffect(() => {
        const firmName = localStorage.getItem('firmName')
        if (firmName) {
            setShowAddFirmButton(false)
        }
    }, [])

    const logoutHandler = () => {
        localStorage.removeItem('loginToken')
        localStorage.removeItem('firmId')
        localStorage.removeItem('firmName')
        setShowLogout(false)
        confirm('Are you sure you want to logout?')
        alert('Logout successful')
        showLoginHandler()
        setShowAddFirmButton(true)
    }

    const showLoginHandler = () => {
        setShowLogin(true)
        setShowRegister(false)
            setShowAddFirm(false)
            setShowAddProduct(false)
            setShowWelcome(false)
            setShowAllProducts(false)
    }
    const showRegisterHandler = () => {
        setShowRegister(true)
        setShowLogin(false)
        setShowAddFirm(false)
        setShowAddProduct(false)
        setShowWelcome(false)
        setShowAllProducts(false)
    }
    const showAddFirmHandler = () => {
        if (showLogout){
            setShowLogin(false)
        setShowRegister(false)
        setShowAddFirm(true)
        setShowAddProduct(false)
        setShowWelcome(false)
        setShowAllProducts(false)
        }
        else {
            alert('Please login to add a firm')
            showLoginHandler()
        }
        
    }
    const showAddProductHandler = () => {
            if (showLogout){ 
        setShowLogin(false)
        setShowRegister(false)
        setShowAddFirm(false)
        setShowAddProduct(true)
        setShowWelcome(false)
        setShowAllProducts(false)}
        else {
            alert('Please login to add a product')
            showLoginHandler()
        }
    }
    const showWelcomeHandler = () => {
        setShowLogin(false)
        setShowRegister(false)
        setShowAddFirm(false)
        setShowAddProduct(false)
        setShowWelcome(true)
        setShowAllProducts(false)
    }
    const showAllProductsHandler = () => {
        if (showLogout){
        setShowLogin(false)
        setShowRegister(false)
        setShowAddFirm(false)
        setShowAddProduct(false)
        setShowWelcome(false)
        setShowAllProducts(true)}
        else {
            alert('Please login to view all products')
            showLoginHandler()
        }
    }
    
  return (
    <>
    <section className="landing-page">
        <NavBar  logoutHandler={logoutHandler} showLogout={showLogout} showLoginHandler = {showLoginHandler} showRegisterHandler = {showRegisterHandler} />
        <section className="welcome-section">
            <SideBar showAddFirmButton={showAddFirmButton} showAllProductsHandler={showAllProductsHandler} showAddFirmHandler={showAddFirmHandler} showAddProductHandler={showAddProductHandler}/>
            {/* <VendorLogin/>
            <VendorRegister/> */}
             {showLogin && <VendorLogin showWelcomeHandler={showWelcomeHandler}/>}
             {showRegister && <VendorRegister showLoginHandler= {showLoginHandler}/>}
                {showAddFirm && <AddFirm/>}
                {showAddProduct && <AddProduct/>}
                {showWelcome && <WelcomePage/>}
                {showAllProducts && <AllProducts/>}
            {/* <AddFirm/> */}
            {/* <AddProduct/> */}
            
        </section>
        

    </section>


    </>

  )
    }

export default LandingPage
