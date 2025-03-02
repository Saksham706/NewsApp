import React from 'react'
import loading from './loading.gif'

const Spinner =()=> {
    return (
      <div className='text-center'>
        <img className='my3' src={loading} alt="loading" />
      </div>
    )
  }

export default Spinner;