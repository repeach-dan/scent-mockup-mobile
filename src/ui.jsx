import React, { useState, useEffect, useId, createContext, useContext } from 'react'
import {
  MdOutlineHome, MdOutlineGridView, MdOutlineLayers, MdOutlineSmartphone, MdOutlineDescription,
  MdOutlineStarBorder, MdOutlineChatBubbleOutline, MdOutlineHelpOutline, MdOutlineNotificationsNone,
  MdOutlineWaterDrop, MdOutlineEco, MdOutlineWaves, MdOutlineThermostat, MdOutlineShield, MdCheck,
  MdOutlinePeopleAlt, MdOutlineWifi, MdOutlineApartment, MdOutlineInventory2, MdAdd, MdRemove,
  MdOutlineSend, MdOutlinePhone, MdChevronRight, MdKeyboardArrowDown, MdKeyboardArrowUp,
  MdOutlineThumbUp, MdOutlineTune, MdLogout, MdMenu, MdClose, MdFiberManualRecord,
  MdOutlineSchedule, MdOutlineLocalShipping, MdOutlinePerson, MdOutlineScience, MdOutlinePalette,
  MdOutlineShoppingBag, MdOutlineSettings, MdOutlineReceiptLong, MdOutlineVerified,
  MdOutlineChecklist, MdOutlineLocalFlorist, MdOutlineAutoAwesome,
} from 'react-icons/md'
import { SITES, COMPANY, NOTICES } from './data.js'

/* ================= Icons (Google Material via react-icons) ================= */
const ICONS = {
  home: MdOutlineHome, grid: MdOutlineGridView, layers: MdOutlineLayers, device: MdOutlineSmartphone,
  report: MdOutlineDescription, star: MdOutlineStarBorder, chat: MdOutlineChatBubbleOutline,
  help: MdOutlineHelpOutline, bell: MdOutlineNotificationsNone, bottle: MdOutlineWaterDrop,
  leaf: MdOutlineEco, wave: MdOutlineWaves, thermo: MdOutlineThermostat, shield: MdOutlineShield,
  check: MdCheck, users: MdOutlinePeopleAlt, wifi: MdOutlineWifi, building: MdOutlineApartment,
  box: MdOutlineInventory2, plus: MdAdd, minus: MdRemove, send: MdOutlineSend, phone: MdOutlinePhone,
  chevron: MdChevronRight, down: MdKeyboardArrowDown, up: MdKeyboardArrowUp, thumbUp: MdOutlineThumbUp,
  sliders: MdOutlineTune, logout: MdLogout, menu: MdMenu, x: MdClose, dot: MdFiberManualRecord,
  clock: MdOutlineSchedule, truck: MdOutlineLocalShipping, user: MdOutlinePerson, flask: MdOutlineScience,
  palette: MdOutlinePalette, cart: MdOutlineShoppingBag, settings: MdOutlineSettings,
  receipt: MdOutlineReceiptLong, verified: MdOutlineVerified, checklist: MdOutlineChecklist,
  florist: MdOutlineLocalFlorist, sparkle: MdOutlineAutoAwesome,
}
export function Icon({ name, size = 18, color, className, style }) {
  const C = ICONS[name] || MdFiberManualRecord
  return <C size={size} color={color} className={className} style={{ display: 'block', flexShrink: 0, ...style }} />
}

/* ================= Brand logo mark (clean leaf) ================= */
export function Logo({ size = 20, fill = '#fff', vein = 'rgba(240,98,15,.85)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block' }}>
      <path d="M4.2 19.8C4.2 11 10.2 4.7 20 4.2c.5 9.8-5.8 15.6-13.6 15.6-1 0-2.2-.1-2.2-.1z" fill={fill} />
      <path d="M6.6 17.4C10 14 13.4 11.2 17.8 8.9" fill="none" stroke={vein} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* ================= Donut / Ring ================= */
const DONUT_GRAD = {
  'var(--org)': ['#FF9A56', '#F0620F'],
  'var(--green)': ['#35C07D', '#17864F'],
  'var(--amber)': ['#F6B23A', '#E8930C'],
  'var(--red)': ['#EF6A5D', '#E14638'],
}
export function Donut({ value = 0, max = 100, size = 108, stroke = 11, color = 'var(--org)', track = '#EDEFF2', center, sub }) {
  const uid = useId().replace(/:/g, '')
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, value / max))
  const [g0, g1] = DONUT_GRAD[color] || DONUT_GRAD['var(--org)']
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={'dg' + uid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={g0} /><stop offset="1" stopColor={g1} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#dg${uid})`} strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset .7s cubic-bezier(.22,.85,.24,1)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: size * 0.225, fontWeight: 850, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>{center ?? value}</div>
        {sub && <div style={{ fontSize: 11, color: 'var(--faint)', fontWeight: 650, marginTop: 3 }}>{sub}</div>}
      </div>
    </div>
  )
}

/* ================= Line chart (responsive viewBox) ================= */
export function LineChart({ data, max = 300, threshold, safeBand, color = 'var(--green)', height = 150 }) {
  const uid = useId().replace(/:/g, '')
  const w = 480, h = height
  const pad = { l: 30, r: 10, t: 12, b: 22 }
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b
  const x = (i) => pad.l + (i / (data.length - 1)) * iw
  const y = (v) => pad.t + ih - (Math.min(v, max) / max) * ih
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L${x(data.length - 1)},${pad.t + ih} L${pad.l},${pad.t + ih} Z`
  const ticks = [0, max * 0.5, max]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" preserveAspectRatio="none" style={{ display: 'block', height }}>
      {safeBand != null && <rect x={pad.l} y={y(safeBand)} width={iw} height={pad.t + ih - y(safeBand)} fill="var(--org)" opacity="0.07" />}
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={pad.l} y1={y(t)} x2={w - pad.r} y2={y(t)} stroke="#EEF0F3" strokeWidth="1" />
          <text x={pad.l - 6} y={y(t) + 3} textAnchor="end" fontSize="9" fill="#B4B9C1">{Math.round(t)}</text>
        </g>
      ))}
      {threshold != null && (
        <>
          <line x1={pad.l} y1={y(threshold)} x2={w - pad.r} y2={y(threshold)} stroke="var(--red)" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x={w - pad.r} y={y(threshold) - 5} textAnchor="end" fontSize="9" fill="var(--red)" fontWeight="700">안전 상한 {threshold}</text>
        </>
      )}
      <defs>
        <linearGradient id={'lg' + uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.24" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#lg${uid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* ================= Month bars (responsive) ================= */
export function MonthBars({ data, unit = '%' }) {
  const W = 520, H = 190
  const padT = 34, padB = 26, padX = 12
  const iw = W - padX * 2, ih = H - padT - padB
  const n = data.length
  const slot = iw / n
  const bw = Math.min(40, slot * 0.5)
  const y0 = padT + ih
  const max = Math.max(...data.map((d) => d.v)) * 1.15
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="mbFull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F79A56" /><stop offset="1" stopColor="#F26E21" /></linearGradient>
        <linearGradient id="mbSoft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBD8C0" /><stop offset="1" stopColor="#F9C6A5" /></linearGradient>
      </defs>
      <line x1={padX} y1={y0} x2={W - padX} y2={y0} stroke="#E3E7EB" strokeWidth="1.2" />
      {data.map((d, i) => {
        const cx = padX + slot * i + slot / 2
        const bh = (d.v / max) * ih
        const yy = y0 - bh
        const last = i === n - 1
        return (
          <g key={i}>
            <rect x={cx - bw / 2} y={yy} width={bw} height={bh} rx="6" fill={last ? 'url(#mbFull)' : 'url(#mbSoft)'} />
            <text x={cx} y={yy - 9} textAnchor="middle" fontSize="14" fontWeight="800" fill={last ? '#D95E17' : '#7B828C'}>{d.v}{unit}</text>
            <text x={cx} y={y0 + 18} textAnchor="middle" fontSize="12" fontWeight={last ? 700 : 500} fill={last ? '#20242E' : '#9AA1AC'}>{d.m}</text>
          </g>
        )
      })}
    </svg>
  )
}

/* ================= Card / Stat / Pill ================= */
export function Card({ title, more, moreHref, icon, children, style, pad = true, className = '' }) {
  return (
    <div className={'card ' + className} style={style}>
      {title && (
        <div className="card-head">
          {icon && <span className="card-ico"><Icon name={icon} size={15} /></span>}
          <h3>{title}</h3>
          {more && (moreHref ? <a className="more" href={moreHref}>{more} <Icon name="chevron" size={12} /></a> : <span className="more">{more}</span>)}
        </div>
      )}
      {children}
    </div>
  )
}

export function Stat({ icon, label, value, unit, sub, tone, href }) {
  const inner = (
    <>
      <div className="stat-top"><span className="stat-ico"><Icon name={icon} size={15} /></span>{label}{href && <Icon name="chevron" size={13} color="var(--faint)" />}</div>
      <div className="stat-val">{value}{unit && <small>{unit}</small>}</div>
      {sub && <div className={'stat-sub' + (tone ? ' ' + tone : '')}>{sub}</div>}
    </>
  )
  return href ? <a className="stat stat-link" href={href}>{inner}</a> : <div className="stat">{inner}</div>
}

export function Pill({ tone = 'ok', icon, children }) {
  return <span className={'pill ' + tone}>{icon && <Icon name={icon} size={13} />}{children}</span>
}
export function Tag({ tone = 'gray', children }) { return <span className={'tag ' + tone}>{children}</span> }

/* ================= Site context (우리 회사 지점 전환) ================= */
const SiteCtx = createContext(null)
export function SiteProvider({ children }) {
  const [idx, setIdx] = useState(() => {
    const v = Number(localStorage.getItem('cust_site'))
    return v >= 0 && v < SITES.length ? v : 0
  })
  useEffect(() => { localStorage.setItem('cust_site', String(idx)) }, [idx])
  return <SiteCtx.Provider value={{ sites: SITES, idx, setIdx, site: SITES[idx] }}>{children}</SiteCtx.Provider>
}
export function useSite() { return useContext(SiteCtx) || { sites: SITES, idx: 0, setIdx: () => {}, site: SITES[0] } }

/* ================= Navigation model ================= */
export const NAV = [
  { id: 'home', label: '홈', icon: 'home', tab: true },
  { id: 'spaces', label: '공간 현황', icon: 'layers', tab: true, tabLabel: '공간' },
  { id: 'store', label: '향 주문 · 스토어', icon: 'cart', tab: true, tabLabel: '스토어' },
  { id: 'feedback', label: '이용자 피드백', icon: 'star', tab: true, tabLabel: '피드백' },
  { id: 'mypage', label: '마이페이지', icon: 'user', tab: true, tabLabel: 'MY' },
  { id: 'report', label: '운영 리포트', icon: 'report' },
  { id: 'devices', label: '디바이스', icon: 'device' },
  { id: 'transparency', label: '전성분 · 향 투명성', icon: 'flask' },
  { id: 'support', label: '고객센터', icon: 'help' },
]

/* ================= Site switcher ================= */
function SiteSwitcher() {
  const { sites, idx, setIdx, site } = useSite()
  const [open, setOpen] = useState(false)
  return (
    <div className="siteswitch">
      <button className="ss-btn" onClick={() => setOpen((v) => !v)}>
        <span className="ss-txt"><b>{site.name}</b><small>{site.floor}</small></span>
        <Icon name="down" size={16} color="var(--faint)" />
      </button>
      {open && (
        <>
          <div className="ss-scrim" onClick={() => setOpen(false)} />
          <div className="ss-menu">
            <div className="ss-menu-h">우리 사업장 {sites.length}곳</div>
            {sites.map((s, i) => (
              <button key={s.id} className={'ss-opt' + (i === idx ? ' on' : '')} onClick={() => { setIdx(i); setOpen(false) }}>
                <span className={'ss-ava ' + s.tone}>{s.name.replace('Acme ', '').slice(0, 1)}</span>
                <span className="ss-txt"><b>{s.name}</b><small>{s.floor}</small></span>
                <span className={'tag ' + s.tone}>{s.status}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ================= Notifications ================= */
function Notifications() {
  const [open, setOpen] = useState(false)
  return (
    <div className="notif">
      <button className="icon-btn" onClick={() => setOpen((v) => !v)} aria-label="알림">
        <Icon name="bell" size={23} />
        <span className="notif-dot" />
      </button>
      {open && (
        <>
          <div className="ss-scrim" onClick={() => setOpen(false)} />
          <div className="notif-menu">
            <div className="notif-h">알림</div>
            {NOTICES.map((n) => (
              <a key={n.id} href={n.href} className="notif-item" onClick={() => setOpen(false)}>
                <span className={'notif-ico ' + n.tone}><Icon name={n.icon} size={15} /></span>
                <span className="notif-body"><b>{n.title}</b><small>{n.desc}</small></span>
                <span className="notif-time">{n.time}</span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ================= Responsive Shell ================= */
export function Shell({ active, title, sub, children }) {
  const [drawer, setDrawer] = useState(false)
  useEffect(() => { setDrawer(false) }, [active])
  const tabs = NAV.filter((n) => n.tab)
  return (
    <div className="app">
      {/* --- Desktop sidebar --- */}
      <aside className="sidebar">
        <a className="brand" href="#/home">
          <span className="brand-logo"><Logo size={20} /></span>
          <span className="brand-txt"><b>Acme 향 관리</b><small>고객 포털 · {COMPANY.plan}</small></span>
        </a>
        <nav className="side-nav">
          {NAV.map((n) => (
            <a key={n.id} href={'#/' + n.id} className={'side-item' + (n.id === active ? ' on' : '')}>
              <Icon name={n.icon} size={18} />{n.label}
            </a>
          ))}
        </nav>
        <a className="side-cs" href="#/support">
          <span className="cs-ava"><Icon name="phone" size={15} color="#fff" /></span>
          <span><b>전담 매니저</b><small>{COMPANY.csManager} · {COMPANY.csPhone}</small></span>
        </a>
        <a className="side-logout" href="#/login"><Icon name="logout" size={16} /> 로그아웃</a>
      </aside>

      {/* --- Mobile drawer --- */}
      {drawer && (
        <div className="drawer-wrap">
          <div className="drawer-scrim" onClick={() => setDrawer(false)} />
          <div className="drawer">
            <div className="drawer-h">
              <span className="brand-logo"><Icon name="leaf" size={18} color="#fff" /></span>
              <span className="brand-txt"><b>Acme 향 관리</b><small>고객 포털 · {COMPANY.plan}</small></span>
              <button className="icon-btn" onClick={() => setDrawer(false)}><Icon name="x" size={20} /></button>
            </div>
            <nav className="side-nav">
              {NAV.map((n) => (
                <a key={n.id} href={'#/' + n.id} className={'side-item' + (n.id === active ? ' on' : '')} onClick={() => setDrawer(false)}>
                  <Icon name={n.icon} size={18} />{n.label}
                </a>
              ))}
            </nav>
            <a className="side-cs" href="#/support" onClick={() => setDrawer(false)}>
              <Icon name="phone" size={15} />
              <span><b>전담 매니저</b><small>{COMPANY.csManager} · {COMPANY.csPhone}</small></span>
            </a>
            <a className="side-logout" href="#/login"><Icon name="logout" size={16} /> 로그아웃</a>
          </div>
        </div>
      )}

      {/* --- Main --- */}
      <div className="main">
        <header className="topbar">
          <a className="topbar-brand" href="#/home" aria-label="홈">
            <span className="brand-logo"><Logo /></span>
            <span className="wordmark"><b>향 관리</b></span>
          </a>
          <SiteSwitcher />
          <div className="top-right">
            <Notifications />
            <button className="icon-btn burger" onClick={() => setDrawer(true)} aria-label="메뉴"><Icon name="menu" size={25} /></button>
          </div>
        </header>

        <div className="scroll">
          <div className="page">
            <div className="page-head">
              <div>
                <h1>{title}</h1>
                {sub && <p>{sub}</p>}
              </div>
            </div>
            {children}
          </div>
        </div>

        {/* --- Mobile bottom tab bar --- */}
        <nav className="tabbar">
          {tabs.map((n) => (
            <a key={n.id} href={'#/' + n.id} className={n.id === active ? 'on' : ''}>
              <span className="ti"><Icon name={n.icon} size={20} /></span>
              <span>{n.tabLabel || n.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
