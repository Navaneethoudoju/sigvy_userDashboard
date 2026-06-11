import React from 'react'
import { useState } from 'react'
import API_PATH from '../../helpers/ApiPath.js'

const AddProduct = () => {
  const [productName, setProductName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState([])
  const [bestSeller, setBestSeller] = useState(false)
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)

    const handleCategoryChange = (e) => {
      const value = e.target.value
      if (category.includes(value)) {
        setCategory(category.filter((item) => item !== value))
      }
      else {     setCategory([...category, value])
      }
    }
    const handleBestSellerChange = (value) => {
      setBestSeller(value)
    }
    const handleImageChange = (e) => {
      setImage(e.target.files[0])
    }
    const handleSubmit = async (e) => {
      e.preventDefault()
      try {
        const firmId = localStorage.getItem('firmId')
        const logintoken = localStorage.getItem('loginToken')
        if (!logintoken) {
          alert('Please login to add a product')
          return
        }
        const formData = new FormData()
        formData.append('productName', productName)
        formData.append('price', price)
        formData.append('bestSeller', bestSeller)
        formData.append('description', description)
        formData.append('image', image)
        category.forEach((value) =>{
          formData.append('category', value)})
        const response = await fetch(`${API_PATH}product/addproduct/${firmId}`, {
          method: 'POST',
          headers: {
            'token': `${logintoken}`
          },
          body: formData
        })

        const data = await response.json()

        if (response.ok) {
          alert('Product added successfully')
          setProductName('')
          setPrice('')
          setCategory([])
          setBestSeller(false)
          setDescription('')
          setImage(null)
        } else {
          alert(data.message)
        }
      } catch (err) {
        alert(" error")
        console.error(err)
      }
    }
  return (
    <div className="addProductSection">
        <form className='addProductForm' onSubmit={handleSubmit}>
            <h2>Add New Product</h2>
            <label>Product Name</label>
            <input type="text" name='productName' value={productName} onChange={(e) => setProductName(e.target.value)} placeholder='Enter product name' />
            <label>Price</label>
            <input type="text" name='price' value={price} onChange={(e) => setPrice(e.target.value)} placeholder='Enter price' />
             <div className="categorySection">
              <div className="categoryDiv"> <label>Category :</label></div>
               
                <div className="vegDiv">
                  <label>Veg</label>
                  <input type="checkbox" value="veg" name='veg' checked={category.includes('veg')} onChange={handleCategoryChange} />
                </div>
                <div className="nonVegDiv">
                  <label>Non-Veg</label>
                  <input type="checkbox" value="non-veg" name='nonVeg' checked={category.includes('non-veg')} onChange={handleCategoryChange} />
                </div>
            </div>
             <div className="categorySection">
              <div className="categoryDiv"> <label>Best Seller :</label></div>
               
                <div className="vegDiv">
                  <label>Yes</label>
                  <input type="radio" value="yes" name='bestseller' onChange={() => handleBestSellerChange(true)} />
                </div>
                <div className="nonVegDiv">
                  <label>No </label>
                  <input type="radio" value="no" name='bestseller'  onChange={() => handleBestSellerChange(false)} />
                </div>
            </div>
              <label>Description</label>
            <input className="descriptionInput" type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
            <label>Image</label>
            <input type="file" onChange={handleImageChange}/>
            <button type='submit'>Add Product</button>
        </form>
    </div>
  )
}

export default AddProduct
