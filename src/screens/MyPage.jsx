import React from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { COMPANY, ORDERS, orderStatusTone, TICKETS } from '../data.js'

const won = (n) => '₩' + n.toLocaleString()

const MENU = [
  { icon: 'flask', label: '전성분 · 향 투명성', desc: '성분·농도·정품 인증', href: '#/transparency' },
  { icon: 'layers', label: '공간 향 현황', desc: '구역별 발향·잔량', href: '#/spaces' },
  { icon: 'star', label: '이용자 피드백', desc: '반응 확인 · 향 조정 요청', href: '#/feedback' },
  { icon: 'report', label: '운영 리포트', desc: '절감·안전·만족도', href: '#/report' },
  { icon: 'device', label: '디바이스', desc: '기기 상태·카트리지', href: '#/devices' },
  { icon: 'help', label: '고객센터', desc: '문의 · FAQ · 전담 매니저', href: '#/support' },
]

export default function MyPage() {
  const { site, sites, idx, setIdx } = useSite()
  const openTickets = (TICKETS[site.id] || []).filter((t) => t.status !== '답변완료').length

  return (
    <Shell active="mypage" title="마이페이지" sub={`${COMPANY.name} · ${COMPANY.plan}`}>
      {/* 프로필 */}
      <div className="card glass">
        <div className="flex" style={{ gap: 14 }}>
          <span className="ava" style={{ width: 52, height: 52, background: 'var(--grad-org)', color: '#fff', fontSize: 20, boxShadow: 'var(--sh-org)' }}>{COMPANY.manager.slice(0, 1)}</span>
          <div className="grow">
            <b style={{ fontSize: 17 }}>{COMPANY.manager}님</b>
            <div className="tiny" style={{ marginTop: 2 }}>{COMPANY.name} · {COMPANY.role}</div>
          </div>
          <span className="pill org"><Icon name="verified" size={13} /> {COMPANY.plan}</span>
        </div>
        <div className="flex" style={{ gap: 8, marginTop: 14 }}>
          <div className="mini-stat"><b>{sites.length}</b><small>사업장</small></div>
          <div className="mini-stat"><b>{sites.reduce((a, s) => a + s.m.devTotal, 0)}</b><small>디바이스</small></div>
          <div className="mini-stat"><b>{ORDERS.length}</b><small>주문</small></div>
          <div className="mini-stat"><b>{openTickets}</b><small>진행 문의</small></div>
        </div>
      </div>

      {/* 내 사업장 */}
      <Card title="내 사업장" icon="building" style={{ marginTop: 12 }}>
        {sites.map((s, i) => (
          <button key={s.id} className="mp-site" onClick={() => setIdx(i)}>
            <span className={'ss-ava ' + s.tone} style={{ borderRadius: 10 }}>{s.name.replace('Acme ', '').slice(0, 1)}</span>
            <div className="grow" style={{ minWidth: 0, textAlign: 'left' }}>
              <b style={{ fontSize: 13.5 }}>{s.name}</b>
              <div className="tiny">{s.floor}</div>
            </div>
            <Tag tone={s.tone}>{s.status}</Tag>
            {i === idx && <span className="tag org">선택됨</span>}
          </button>
        ))}
      </Card>

      {/* 최근 주문 */}
      <Card title="최근 주문 내역" icon="receipt" more="향 스토어" moreHref="#/store" style={{ marginTop: 12 }}>
        {ORDERS.map((o) => (
          <div key={o.id} className="flex" style={{ padding: '12px 0', borderTop: '1px solid #F2F3F5', gap: 10 }}>
            <div className="grow" style={{ minWidth: 0 }}>
              <div className="flex" style={{ gap: 6 }}><b style={{ fontSize: 13.5 }}>{o.item}</b></div>
              <div className="tiny" style={{ marginTop: 2 }}>{o.id} · {o.kind} · {o.date}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <b className="price" style={{ fontSize: 13.5 }}>{won(o.price)}</b>
              <div style={{ marginTop: 3 }}><Tag tone={orderStatusTone(o.status)}>{o.status}</Tag></div>
            </div>
          </div>
        ))}
      </Card>

      {/* 메뉴 */}
      <Card title="바로가기" icon="grid" style={{ marginTop: 12 }}>
        {MENU.map((m) => (
          <a key={m.href} className="mp-menu" href={m.href}>
            <span className="mp-ico"><Icon name={m.icon} size={17} /></span>
            <div className="grow"><b>{m.label}</b><div className="tiny">{m.desc}</div></div>
            <Icon name="chevron" size={17} color="var(--faint)" />
          </a>
        ))}
      </Card>

      <a className="btn ghost block" href="#/login" style={{ marginTop: 12 }}><Icon name="logout" size={16} /> 로그아웃</a>
      <div className="center tiny" style={{ marginTop: 12 }}>Acme 향 관리 고객 포털 · v1.0 · 전담 매니저 {COMPANY.csManager}</div>
    </Shell>
  )
}
