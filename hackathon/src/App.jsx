import {Routes, Route, Navigate } from 'react-router';
import { useEffect, useState } from 'react';
import { Homepage } from "./pages/Homepage"
import { Page2 } from "./pages/Page2"

export function App() {
  return(
    <Routes>
      <Route index element={<Homepage/>}></Route>
      <Route path = "/page2" element={<Page2/>} />
    </Routes>
  )  
}