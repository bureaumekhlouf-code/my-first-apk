import React from 'react'
export default function SupportPage(){
  const topics=[{title:'Missing People',desc:'Help and report options.'},{title:'Lost Pets',desc:'Guidelines for pets.'},{title:'Rewards',desc:'About rewards'}]
  return (<div>
    <h2 style={{color:'#0369a1'}}>Support & Help Center</h2>
    <div style={{display:'flex',gap:12,marginTop:12}}>
      {topics.map((t,i)=>(<div key={i} className='card' style={{flex:1}}><h4>{t.title}</h4><p style={{color:'#6b7280'}}>{t.desc}</p></div>))}
    </div>
    <div style={{marginTop:12}} className='card'>
      <h4>Submit a Support Request</h4>
      <form onSubmit={(e)=>{e.preventDefault();alert('Support request submitted — demo')}}>
        <input className='input' placeholder='Your name'/><br/><br/>
        <input className='input' placeholder='Email'/><br/><br/>
        <input className='input' placeholder='Category'/><br/><br/>
        <textarea className='input' rows={4} placeholder='Message'/><br/><br/>
        <button className='btn'>Submit Request</button>
      </form>
    </div>
  </div>)
}
