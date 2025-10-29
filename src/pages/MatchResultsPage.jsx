import React from 'react'
export default function MatchResultsPage(){
  const found=true; const percent=87
  return (<div>
    <h2 style={{color:'#0369a1'}}>AI Match Results</h2>
    {found ? <div className='card'><p>Possible Match — {percent}%</p><button className='btn'>Contact Owner</button></div> : <div className='card'><p>No match found. Try another photo.</p></div>}
  </div>)
}
