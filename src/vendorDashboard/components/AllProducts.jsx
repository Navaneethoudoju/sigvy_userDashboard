import React  from 'react'
import API_PATH from '../helpers/ApiPath.js'
import  { useEffect } from 'react'
import { useState } from 'react'

const AllProducts = () => {
  const [products, setProducts] = React.useState([])
  const showProducts = async () => {
    const firmId = localStorage.getItem('firmId')
    console.log("Fetching products for firmId:", firmId)
    try {
      const response = await fetch(`${API_PATH}product/getproducts/${firmId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })
      if (!response.ok) {
        console.error('Failed to fetch products, server responded with', response.status)
        setProducts([])
        return
      }
      const data = await response.json()
      console.log("Products fetched:", data)
      const allProducts = data
      setProducts(allProducts)  
    } catch (error) {
      console.error("Failed to fetch products. Please try again.")
      console.error(error)
    }
  }
  useEffect(() => {
    showProducts()
  }, [])
  console.log("Products in state:", products)

  const handleDelete = async (productId) => {
    try {
      const logintoken = localStorage.getItem('loginToken')
      if (!logintoken) {  
        alert('Please login to delete a product')
        return
      }
      const response = await fetch(`${API_PATH}product/deleteproduct/${productId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      })
      const data = await response.json()
      if (response.ok) {
        confirm('Are you sure you want to delete this product?')
        alert('Product deleted successfully')
        setProducts(products.filter(product => product._id !== productId))
      } else {
        alert(data.message || 'Failed to delete product')
        return
      }
      // Remove the deleted product from the state
      
    } catch (error) {
      console.error("Failed to delete product. Please try again.")
      console.error(error)
    }
  }

  return (
    <div>
      {products.length === 0 ? (
        <p>No products found. Please add some products.</p>
      ) : (
        <table className='productTable'>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>image</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item._id}>
                <td>{item.productName}</td>
                <td>{item.price}</td>
                <td><img src={`${API_PATH}${item.image}`} alt={item.productName} className='productImage' /></td>
                <td><button onClick={() => handleDelete(item._id) } className='deleteButton'>Delete</button></td>
              </tr>))}
            </tbody>
        </table>
        )
        
      }
    </div>
  )
}

export default AllProducts
