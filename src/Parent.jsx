import React from 'react'
import { useNavigate } from 'react-router-dom'

const Parent = () => {
  const navigate = useNavigate();
  const handle = () => {
    navigate("/child?age=22&city=Delhi#profile",{state:{name:"prashant"}})  
  }
  
  return (
    <button onClick={handle}>Go About</button>
  )
}

export default Parent