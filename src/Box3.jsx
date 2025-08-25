import React from 'react'
import { Fragment } from 'react'

const Box3 = (props) => {
    console.log(props);
    
  return (
    <div className='box'>
      {
        props.value1.products.map((data)=>{
               
               
               return <Fragment>

            <img height={80} width={80} src={data.images} alt="" />
                </Fragment>

        })
      }
    </div>
  )
}

export default Box3
