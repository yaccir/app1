import React, { useContext } from 'react'
import Contx from './context';

const E = () => {

    const ll=useContext(Contx)
  return (
    <div>

        I AM E component

     and the value is {ll.HY}

    </div>
  )
}

export default E;