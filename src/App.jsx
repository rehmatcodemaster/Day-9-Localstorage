import React from 'react'

const App = () => {
  localStorage.setItem("user","Rehmat ")
   const user = localStorage.getItem("user")
   localStorage.removeItem("user")
  console.log(user);

  const user = {
    username:"Rehmat Ullah",
    age:20,
  }
  console.log(user);

  localStorage.setItem("user",JSON.stringify(user ))
  
  const user =  JSON.parse(localStorage.getItem("user"))
  console.log(user);
  
  
  return (
    <div>
      <h1>App </h1>
    </div>
  )
}

export default App
