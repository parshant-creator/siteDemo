import React, { useState } from 'react'
import { CircleLoader, ClimbingBoxLoader } from 'react-spinners'
const Spinner = () => {
    const [loading , setLoading] =useState(false)
    const handle = () =>{
        setLoading (true)
    }
  return (
    <>
     <button onClick={handle}>click </button>
       {loading && <ClimbingBoxLoader size={20} />}<br/><br/>
       {loading && <CircleLoader size={20} />}
    </>
   
   
  )
}

export default Spinner