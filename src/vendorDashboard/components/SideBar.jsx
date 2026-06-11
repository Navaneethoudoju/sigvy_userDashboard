import React from 'react'

const SideBar = (props) => {
  return (
    <div className= "sideBar">
      <ul>
        { props.showAddFirmButton ? <li onClick={props.showAddFirmHandler}>Add Firm</li> : <> </>} 
        
        <li onClick={props.showAddProductHandler}>Add Product</li>
        <li onClick={props.showAllProductsHandler}>All Products</li>
        <li>User Details</li>
      </ul>
    </div>
  )
}

export default SideBar
