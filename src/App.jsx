import React from "react";
import './App.css'
import { Route,Routes,Link } from "react-router-dom";
import Dashboard from "./dashboard";
import Details from "./details";
export default function App(){
  return(
    <Routes>
      {/* <Route path="/" element={<Dashboard/>}/> */}
      <Route path="/" element={<Details/>}/>
    </Routes>

  )
}