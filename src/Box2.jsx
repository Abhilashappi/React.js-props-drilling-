import React from 'react'
import Box3 from './Box3'
import Box4 from './Box4'
const Box2 = (props) => {
    console.log(props);
    
  return (
    <div id='box2'>
      <h1 style={{position:'absolute',top:10,fontFamily:'fantasy',color:'ButtonFace'}}><big><u>BOX2</u></big></h1>
      <Box3 value1={props.max.data1}></Box3>
      <Box4 value2={props.max.data2}></Box4>
      
    </div>
  )
}

export default Box2
