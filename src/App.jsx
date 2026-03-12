import React from 'react'
import { ToastContainer } from 'react-toastify'
import CrudOperationHome from './crudoperation/CrudOperationHome'

const App = () => {
  return (
    <div>
       <CrudOperationHome/>
         <ToastContainer/>

    </div>
  )
}

export default App