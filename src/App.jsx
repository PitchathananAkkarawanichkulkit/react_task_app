import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './screens/Home'
import AddTask from './screens/AddTask'
import UpdateTask from './screens/UpdateTask' 
import ShowAllTask from './screens/ShowAllTask'


export default function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/addtask' element={<AddTask />} />
      <Route path='/updatetask/:id' element={<UpdateTask />} />
      <Route path='/showalltask' element={<ShowAllTask />} />
    </Routes>
    </BrowserRouter> 


    </>
  )
}
