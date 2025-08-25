import React from 'react'
import Box2 from './Box2'
const Box1 = (props) => {
    console.log(props);
    
  return (
    <div id='box1'>
      <h1 style={{position:'absolute',bottom:690,color:'lightsalmon',fontSize:50}}><big><u>props drilling</u></big></h1>
      <Box2 max={props}></Box2>
      
    </div>
  )
}

export default Box1
