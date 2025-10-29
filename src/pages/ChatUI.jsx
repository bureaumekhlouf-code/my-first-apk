import React from 'react'
export default function ChatUI(){
  const msgs=[{id:1,sender:'user',text:'I saw your dog near the park',time:'2:35 PM'},{id:2,sender:'owner',text:'Thanks! Can you describe?',time:'2:36 PM'}]
  return (<div>
    <h2 style={{color:'#0369a1'}}>Chat</h2>
    <div style={{height:360,overflowY:'auto',padding:12,background:'white',borderRadius:10}}>
      {msgs.map(m=>(<div key={m.id} style={{display:'flex',justifyContent:m.sender==='owner'?'flex-end':'flex-start',marginBottom:8}}>
        <div style={{background:m.sender==='owner'?'#0369a1':'#f3f4f6',color:m.sender==='owner'?'white':'black',padding:10,borderRadius:12,maxWidth:'70%'}}>{m.text}<div style={{fontSize:11,marginTop:6,color:'#9ca3af'}}>{m.time}</div></div>
      </div>))}
    </div>
    <div style={{display:'flex',gap:8,marginTop:8}}><input className='input' placeholder='Type a message...'/> <button className='btn'>Send</button></div>
  </div>)
}
