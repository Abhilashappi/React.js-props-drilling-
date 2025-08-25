import React from 'react'
import { Fragment } from 'react';

const Box4 = (props) => {
    console.log(props);
    
  
          return (
            <div className='box'>
              {
                props.value2.map((data)=>{
                    
                       return <Fragment>
        
                    <img height={80} width={80} src={data.avatar_url} alt="" />
                    </Fragment>
                
                })
              }
    </div>
  )
}

export default Box4
