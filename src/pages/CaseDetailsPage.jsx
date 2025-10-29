import React, {useState} from 'react'
export default function CaseDetailsPage(){
  const data = {name:'Sophia Miller', age:'6 years', type:'Child', lastSeen:'Central Park, NY', date:'2025-10-20', description:'Last seen wearing a red jacket and blue jeans.', contact:'+1 (555) 123-4567', images:['/case-main.jpg','/case-2.jpg']}
  const [sel,setSel]=useState(data.images[0])
  const [show,setShow]=useState(false)
  const [note,setNote]=useState('')
  function submit(e){ e.preventDefault(); setShow(false); alert('✅ Your report has been received. Thank you!') }
  return (<div>
    <h2 style={{color:'#0369a1'}}>Case Details</h2>
    <div style={{display:'flex',gap:12,alignItems:'flex-start'}}>
      <div style={{flex:1}}>
        <img src={sel} style={{width:'100%',height:320,objectFit:'cover',borderRadius:10}}/>
        <div style={{display:'flex',gap:8,marginTop:8}}>
          {data.images.map((im,i)=>(<img key={i} src={im} onClick={()=>setSel(im)} style={{width:80,height:80,objectFit:'cover',borderRadius:8,cursor:'pointer',border: sel===im?'3px solid #7dd3fc':'2px solid #e5e7eb'}}/>))}
        </div>
      </div>
      <div style={{width:360}}>
        <h3>{data.name}</h3>
        <p style={{color:'#6b7280'}}>{data.type} • {data.age} • Last seen: {data.lastSeen}</p>
        <p style={{marginTop:12}}>{data.description}</p>
        <div style={{marginTop:12}}><strong>Contact:</strong> {data.contact}</div>
        <div style={{marginTop:12}}>
          <button className='btn' onClick={()=>setShow(true)}>I've Seen This</button>{' '}
          <button className='btn-outline' onClick={()=>navigator.clipboard.writeText(window.location.href)}>Share</button>
        </div>
      </div>
    </div>

    {show && <div style={{marginTop:12}} className='card'>
      <h4>Report a sighting</h4>
      <form onSubmit={submit}>
        <textarea className='input' value={note} onChange={e=>setNote(e.target.value)} placeholder='Where did you see them?'/>
        <div style={{marginTop:8}}><input type='file' multiple accept='image/*'/></div>
        <div style={{marginTop:8}}><button className='btn' type='submit'>Submit</button> <button className='btn-outline' type='button' onClick={()=>setShow(false)}>Cancel</button></div>
      </form>
    </div>}
  </div>)
}
