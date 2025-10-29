import React, { useEffect, useState } from 'react'
export default function MapPage(){
  const [loc,setLoc]=useState('Locating...')
  useEffect(()=>{
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition((p)=>setLoc(p.coords.latitude.toFixed(4)+', '+p.coords.longitude.toFixed(4)),()=>setLoc('Permission denied'))
    } else setLoc('Not supported')
  },[])
  return (<div>
    <h2 style={{color:'#0369a1'}}>Map - Nearby Reports</h2>
    <p style={{color:'#6b7280'}}>Your location: {loc}</p>
    <div style={{height:300, borderRadius:12, background:'#e0f2fe', display:'flex', alignItems:'center', justifyContent:'center', color:'#0369a1'}}>Interactive Map Placeholder</div>
  </div>)
}
