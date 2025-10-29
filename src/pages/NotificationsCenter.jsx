import React from 'react'
export default function NotificationsCenter(){
  const nots=[{id:1,title:'Possible Match Found',msg:'A possible match near Los Angeles',time:'2m'},{id:2,title:'Nearby Report',msg:'Lost pet added near you',time:'15m'}]
  return (<div>
    <h2 style={{color:'#0369a1'}}>Notifications</h2>
    <div style={{display:'grid',gap:8,marginTop:12}}>
      {nots.map(n=>(<div key={n.id} className='card'><strong>{n.title}</strong><div style={{color:'#6b7280',fontSize:13}}>{n.msg}</div><div style={{color:'#9ca3af',fontSize:12,marginTop:6}}>{n.time}</div></div>))}
    </div>
  </div>)
}
