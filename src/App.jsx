import React, {useState} from 'react'
import MapPage from './pages/MapPage'
import ReportMissingPage from './pages/ReportMissingPage'
import CaseDetailsPage from './pages/CaseDetailsPage'
import ChatListPage from './pages/ChatListPage'
import ChatUI from './pages/ChatUI'
import SupportPage from './pages/SupportPage'
import NotificationsCenter from './pages/NotificationsCenter'
import MatchResultsPage from './pages/MatchResultsPage'

export default function App(){
  const [view,setView]=useState('map')
  return (
    <div className="container">
      <div className="header">
        <h1 style={{color:'#0ea5e9'}}>Hope Finder</h1>
        <div>
          <button className="btn-outline" onClick={()=>setView('map')}>Map</button>{' '}
          <button className="btn-outline" onClick={()=>setView('report')}>Report</button>{' '}
          <button className="btn-outline" onClick={()=>setView('messages')}>Messages</button>{' '}
          <button className="btn-outline" onClick={()=>setView('support')}>Support</button>{' '}
          <button className="btn-outline" onClick={()=>setView('notifications')}>Notifications</button>{' '}
        </div>
      </div>

      <div className="card">
        {view==='map' && <MapPage />}
        {view==='report' && <ReportMissingPage />}
        {view==='case' && <CaseDetailsPage />}
        {view==='messages' && <ChatListPage />}
        {view==='chat' && <ChatUI />}
        {view==='support' && <SupportPage />}
        {view==='notifications' && <NotificationsCenter />}
        {view==='match' && <MatchResultsPage />}
      </div>

      <div className="footer-fixed">
        <button className="btn" onClick={()=>setView('report')}>📍 Report Missing</button>
      </div>

    </div>
  )
}
