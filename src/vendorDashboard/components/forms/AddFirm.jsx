import React from 'react'
import { useState } from 'react'
import API_PATH from '../../helpers/ApiPath.js'

const AddFirm = (props) => {
  const [firmName, setFirmName] = useState('')
  const [area, setArea] = useState('')
  const [category, setCategory] = useState([])
  const [region, setRegion] = useState([])
  const [offer, setOffer] = useState('')
  const [image, setImage] = useState(null)

  const handleCategoryChange = (e) => {
    const value = e.target.value
    if (category.includes(value)) {
      setCategory(category.filter((item) => item !== value))
    }
    else {     setCategory([...category, value])
    }
  }

  const handleRegionChange = (e) => {
    const value = e.target.value
    if (region.includes(value)) {
      setRegion(region.filter((item) => item !== value))
    }
    else {     setRegion([...region, value])
    }
  }
  const handleImageChange = (e) => {
    setImage(e.target.files[0])
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      
      const logintoken = localStorage.getItem('loginToken')
      if (!logintoken) {
        alert('Please login to add a firm')
        return
      }
      const formData = new FormData()
      formData.append('firmName', firmName)
      formData.append('area', area)
      formData.append('offer', offer)
      formData.append('image', image)

      category.forEach((value) =>{
        formData.append('category', value)})

      region.forEach((value) =>{
        formData.append('region', value)})

      const response = await fetch(`${API_PATH}firm/addfirm`, {  
        method: 'POST',
        headers: {
          'token': `${logintoken}`
         
        },
        body: formData
      })
        const data = await response.json()
        const firmId = data.firmId
        if(response.ok){
          alert('Firm added successfully')
          setFirmName('')
          setArea('')
          setCategory([])
          setRegion([])
          setOffer('')
          setImage(null)
          console.log("Firm ID:", data.firmId)
          localStorage.setItem('firmId' ,firmId)
        }
        else if(data.message === "Vendor can only have one firm") {
          alert("You can only have one firm.")}
        
      }
      catch (error) {
        console.log("Failed to add firm. Please try again.")
        console.error(error)
      }

    }    

  return (
    <div className="addFirmSection">
        <form className='addFirmForm' onSubmit={handleSubmit}>
            <h2>Add New Firm</h2>
            <label>Firm Name</label>
            <input type="text" placeholder='Enter firm name' value={firmName} onChange={(e) => setFirmName(e.target.value)} />
            <label>Area</label>
            <input type="text" placeholder='Enter area' value={area} onChange={(e)=> setArea(e.target.value)} />
            <div className="categorySection">
              <div className="categoryDiv"> <label>Category :</label></div>
               
                <div className="vegDiv">
                  <label>Veg</label>
                  <input type="checkbox" checked={category.includes('veg')} value = "veg" name='veg' onChange={handleCategoryChange} />
                </div>
                <div className="nonVegDiv">
                  <label>Non-Veg</label>
                  <input type="checkbox" checked={category.includes('non-veg')} value = "non-veg" name='non-veg' onChange={handleCategoryChange} />
                </div>
            </div>
            <div className="regionSection">
                <div className="regionDiv">
                 <label>Region :</label>
                </div>
               <div className="directionDiv">
                  <div className='innerDiv'>
                      <div className="southIndianDiv">
                      <label>South-Indian</label>
                      <input type="checkbox" checked={region.includes('south-indian')} value="south-indian" name='south-indian' onChange={handleRegionChange} />
                      </div>
                      <div className="northIndianDiv">
                        <label>North-Indian</label>
                        <input type="checkbox" checked={region.includes('north-indian')} value="north-indian" name='north-indian' onChange={handleRegionChange} />
                      </div>
                  </div>
                  <div className='innerDiv'>
                      <div className="chineseDiv">
                        <label>Chinese</label>
                        <input type="checkbox" checked={region.includes('chinese')} value="chinese" name='chinese' onChange={handleRegionChange} />
                      </div>
                      <div className="bakeryDiv">
                        <label>Bakery</label>
                        <input type="checkbox" checked={region.includes('bakery')} value="bakery" name='bakery' onChange={handleRegionChange} />
                      </div>
                  </div>
               </div>
                
                
            </div>
            
            <label>Offer</label>
            <input type="text" value={offer} placeholder='Enter offer details' onChange={(e)=>{setOffer(e.target.value)}} />
            <label>Image</label>
            <input type="file" onChange={handleImageChange}/>
            <button type='submit'>Add Firm</button>
        </form>
    </div>
  )
}


export default AddFirm
