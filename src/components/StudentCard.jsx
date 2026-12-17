import React from 'react'
import './StudentCard.css'

const StudentCard = ({id,name,age,email,image,phone,onDelete}) => {
  return (
    <>
      <div id='studentDetails'>
       
    <div >
 
    <div id='image'>
       <img  src={image} alt="" />
    </div>
    <h2>Id:{id}</h2>
      <h2>Name:{name}</h2>
      <h2>Age:{age}</h2>
      <h2>Phone:{phone}</h2>
      <p>Email:{email}</p>
      <button onClick={()=>onDelete(id)}>Delete</button>
      
    </div>
      

    </div>
    </>
    
  )
}

export default StudentCard
