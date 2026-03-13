import { useLocation } from "react-router-dom";
const Child = () => {
    const location = useLocation()
     console.log(location.pathname) // /child
console.log(location.search)   // ?age=22
console.log(location.hash)     // #top
console.log(location.state) 
  return (
    <div>
        <h1>About Page</h1>
      <p>{location.pathname}</p>
      <h2>{location.hash}</h2>
      <h2>{location.state?.name}</h2>
      <h2>{location.search}</h2>
    </div>
  )
}

export default Child