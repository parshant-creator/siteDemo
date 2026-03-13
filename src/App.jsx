import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Child from './Child'
import Parent from './Parent'
import { toast } from "react-toastify";
import Roast from "./Roast";
import Spinner from './Spinner';
import Chart from './Chart';

const App = () => {
   const notify = () => {
    toast("Hello Prashant 🚀",{
      autoClose: 10000,
      pauseOnHover: true
    })
  };
  return (
    <>
    <Routes>
       <Route path="/" element={<Parent />} />
      <Route path='/child' element= {<Child/>}></Route>
    </Routes>
     <button onClick={notify}>Show Toast</button>
     <Roast />
     <Spinner />
     <Chart/>
    </>
  )
}

export default App
