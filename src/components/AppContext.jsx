import React, { createContext, useContext, useState } from 'react'
import { INITIAL_REQUESTS, OFFERS, CURRENT_USER } from '../data/mockData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [requests, setRequests] = useState(INITIAL_REQUESTS)
  const [offers, setOffers] = useState(OFFERS)
  const [toast, setToast] = useState(null)
  const [helpedIds, setHelpedIds] = useState([])

  function showToast(msg, type = 'success') {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  function addRequest(data) {
    const newReq = {
      ...data,
      id: 'r' + Date.now(),
      userId: CURRENT_USER.id,
      userName: CURRENT_USER.name,
      userInitials: CURRENT_USER.initials,
      avatarColor: CURRENT_USER.avatarColor,
      avatarText: CURRENT_USER.avatarText,
      college: CURRENT_USER.college,
      branch: CURRENT_USER.branch,
      year: CURRENT_USER.year,
      postedAt: 'Just now',
      responses: 0,
      status: 'open',
    }
    setRequests(prev => [newReq, ...prev])
    showToast('Request posted successfully!')
  }

  function addOffer(data) {
    const newOffer = {
      ...data,
      id: 'o' + Date.now(),
      userId: CURRENT_USER.id,
      userName: CURRENT_USER.name,
      userInitials: CURRENT_USER.initials,
      avatarColor: CURRENT_USER.avatarColor,
      avatarText: CURRENT_USER.avatarText,
      postedAt: 'Just now',
    }
    setOffers(prev => [newOffer, ...prev])
    showToast('Offer posted! Others can now find you.')
  }

  function markHelped(requestId) {
    setHelpedIds(prev => [...prev, requestId])
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, responses: r.responses + 1 } : r))
    showToast('Connecting you with them...')
  }

  return (
    <AppContext.Provider value={{ requests, offers, toast, helpedIds, addRequest, addOffer, markHelped, showToast, currentUser: CURRENT_USER }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
