import React from 'react'
import '../App.css';
const box = ({price,name,position,imageAddress,desc,details}) => {

 

  return (
    
    <>
    <div className='card'>
    <div className="top">
     <button>Available</button>
    <h3>${price}</h3>
    </div>
    <div className='image'>
     <img src={imageAddress} alt="product image" />
    </div>
    <div className="middle">
      <h2>{name}</h2>
      <h5>{position}</h5>
      <div className='demo'>
      <i className="fa fa-star"></i>
      <p>{desc}</p>
      </div>
      <div className='button-grp'>
      <button>1</button>
      <button>2</button>
      <button>3</button>
      <button>4</button>
      </div>
      <p>{details}</p>
    </div>
    <div className="bottom">
      <button className='btn'>view Profile</button>
    </div>
    </div>
    </>
  )
}

export default box