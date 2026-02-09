import React ,{useState}from "react";
import "./style.css";
import Header from "./Components/Header";
import Quote from"./Components/Quote";
import Stats from"./Components/Stats";

const App=()=> {
  const[stats,setStats]= useState(1);
  return (
    <div>
     <Header/>
     <Quote counter={()=>setStats(prev=>prev+1)}/>
     <Stats count={stats}/>
    </div>
  );
}
export default App
