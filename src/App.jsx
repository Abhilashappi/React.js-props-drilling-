import React from 'react'
import"./App.css"
import Box1 from './Box1'
import Json from './api.json'
import Json1 from './Api1.json'
const App = () => {
  return (
    <div id='app'>
      <Box1 data1={Json} data2={Json1}></Box1>
    </div>
  )
}

export default App
