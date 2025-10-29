import React, {useState,useEffect} from 'react'

export default function ReportMissingPage(){
  const [form,setForm]=useState({name:'',age:'',type:'child',contact:'',location:'',description:'',images:[],mainIndex:null})
  const [gps,setGps]=useState('')
  useEffect(()=>{ if(navigator.geolocation){navigator.geolocation.getCurrentPosition((p)=>{const c=p.coords.latitude.toFixed(4)+', '+p.coords.longitude.toFixed(4); setGps(c); setForm(f=>({...f,location:c}))},()=>{}) } },[])
  function handleFiles(e){ setForm(f=>({...f,images:Array.from(e.target.files), mainIndex:null})) }
  function setMain(i){ setForm(f=>({...f,mainIndex:i})); alert('Main image updated'); }
  function submit(e){ e.preventDefault(); alert('Report submitted — demo prototype'); setForm({name:'',age:'',type:'child',contact:'',location:gps,description:'',images:[],mainIndex:null}) }
  return (<div>
    <h2 style={{color:'#0369a1'}}>Report Missing</h2>
    <form onSubmit={submit}>
      <label>Photos (optional)</label><br/>
      <input type="file" multiple accept="image/*" onChange={handleFiles} /><br/>
      <div style={{display:'flex',gap:8, marginTop:8}}>
        {form.images.map((img,i)=>(<img key={i} src={URL.createObjectURL(img)} onClick={()=>setMain(i)} style={{width:80,height:80,objectFit:'cover',borderRadius:8,border: form.mainIndex===i?'3px solid #38bdf8':'2px solid #e5e7eb',cursor:'pointer'}} title='Click to set as main image'/>))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginTop:12}}>
        <input className='input' placeholder='Full Name (if known)' value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <input className='input' placeholder='Age' value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/>
      </div>
      <div style={{marginTop:8}}>
        <label>Type</label><br/>
        <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className='input'>
          <option value='child'>Child</option>
          <option value='adult'>Adult</option>
          <option value='pet'>Pet</option>
        </select>
      </div>
      <div style={{marginTop:8}}>
        <label>Last seen location</label><br/>
        <input className='input' value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/>
        <div style={{fontSize:12,color:'#6b7280',marginTop:4}}>GPS detected: {gps}</div>
      </div>
      <div style={{marginTop:8}}>
        <label>Contact (phone or email)</label><br/>
        <input className='input' value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})}/>
      </div>
      <div style={{marginTop:8}}>
        <label>Additional details</label><br/>
        <textarea className='input' rows={5} value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
      </div>
      <div style={{marginTop:12}}>
        <button className='btn' type='submit'>Submit Report</button>
      </div>
    </form>
  </div>)
}
