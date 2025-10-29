import React from 'react'
export default function ChatListPage(){
  const chats=[{id:1,title:'Lost Dog - Central Park',msg:'Thanks, we found him!',time:'2m',unread:1,online:true,image:'/user1.jpg'},{id:2,title:'Found Cat - London',msg:'Can meet?',time:'15m',unread:0,online:false,image:'/user2.jpg'}]
  return (<div>
    <h2 style={{color:'#0369a1'}}>Messages</h2>
    <div style={{display:'grid',gap:8,marginTop:12}}>
      {chats.map(c=>(
        <div key={c.id} className='card' style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <img src={c.image} style={{width:56,height:56,borderRadius:8}}/>
            <div style={{textAlign:'left'}}><strong>{c.title}</strong><div style={{color:'#6b7280',fontSize:13}}>{c.msg}</div></div>
          </div>
          <div style={{textAlign:'right'}}><div style={{color:'#6b7280',fontSize:12}}>{c.time}</div>{c.unread>0 && <div style={{background:'#0369a1',color:'white',borderRadius:20,padding:'4px 8px',marginTop:6}}>{c.unread}</div>}</div>
        </div>
      ))}
    </div>
  </div>)
}
