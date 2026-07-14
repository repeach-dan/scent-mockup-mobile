import React, { useEffect, useState } from 'react'
import { SiteProvider } from './ui.jsx'
import Login from './screens/Login.jsx'
import Home from './screens/Home.jsx'
import Spaces from './screens/Spaces.jsx'
import Devices from './screens/Devices.jsx'
import Report from './screens/Report.jsx'
import Feedback from './screens/Feedback.jsx'
import Support from './screens/Support.jsx'
import Store from './screens/Store.jsx'
import Transparency from './screens/Transparency.jsx'
import MyPage from './screens/MyPage.jsx'

const ROUTES = { home: Home, spaces: Spaces, devices: Devices, report: Report, feedback: Feedback, support: Support, store: Store, refill: Store, transparency: Transparency, mypage: MyPage }

function parse() {
  return window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

export default function App() {
  const [parts, setParts] = useState(parse())
  useEffect(() => {
    const on = () => { setParts(parse()); window.scrollTo(0, 0); document.querySelector('.scroll')?.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    if (window.location.hash.replace(/^#\/?/, '').length === 0) window.location.replace('#/login')
    return () => window.removeEventListener('hashchange', on)
  }, [])

  let body
  if (parts[0] === 'login' || parts.length === 0) body = <Login />
  else { const C = ROUTES[parts[0]] || Home; body = <C route={parts[0]} /> }

  return <SiteProvider>{body}</SiteProvider>
}
