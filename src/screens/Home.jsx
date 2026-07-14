import React from 'react'
import { Shell, Card, Stat, Pill, Tag, Icon, Donut, LineChart, useSite } from '../ui.jsx'
import { FEEDBACK, TICKETS, scentColor } from '../data.js'

export default function Home() {
  const { site } = useSite()
  const m = site.m
  const fb = FEEDBACK[site.id] || []
  const openTickets = (TICKETS[site.id] || []).filter((t) => t.status !== '답변완료')
  const lowLevel = m.level < 30
  const now = new Date(2026, 6, 14, 10, 24)
  const hi = now.getHours() < 12 ? '좋은 아침입니다' : now.getHours() < 18 ? '안녕하세요' : '좋은 저녁입니다'

  return (
    <Shell active="home" title={`${hi}, 김현우님`} sub={`${site.name} · ${site.floor}`}>
      {/* 상태 히어로 — frosted glass */}
      <Card className="glass">
        <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
          <div className="flex">
            <span className="glass-ico"><Icon name="wave" size={16} /></span>
            <b style={{ fontSize: 15 }}>지금 우리 공간</b>
          </div>
          <span className="gpill">
            <Icon name="shield" size={13} color={m.danger ? 'var(--red)' : 'var(--green)'} />
            {m.danger ? '안전 조치 중' : '안전 · 정상'}
          </span>
        </div>
        <div className="flex" style={{ gap: 16, alignItems: 'center' }}>
          <div className="grow">
            <div className="hero-metrics">
              <div>
                <div className="tiny">현재 발향 강도</div>
                <div className="meter"><b>{m.output}</b><small>%</small></div>
              </div>
              <div className="hm-div" />
              <div className="hm-sub">
                <div className="tiny">적응 보상 (L2)</div>
                <div className="v">+{m.adapt}%</div>
              </div>
            </div>
            <div className="glass-track"><div className="meter-fill" style={{ width: m.output + '%' }} /></div>
          </div>
          <Donut value={m.level} max={100} size={90} stroke={10} color={lowLevel ? 'var(--amber)' : 'var(--org)'} center={m.level + '%'} sub="향료 잔량" />
        </div>
        <div className="glass-chips">
          <span className="gchip"><i className="gd" style={{ background: 'var(--green)' }} /> 공기질 {m.air}</span>
          <span className="gchip">{m.temp} · 습도 {m.humid}</span>
          <span className="gchip"><i className="gd" style={{ background: 'var(--org)' }} /> AI 자동제어</span>
        </div>
      </Card>

      {/* 리필 알림 */}
      {lowLevel && (
        <a href="#/refill" style={{ display: 'block', marginTop: 12 }}>
          <div className="callout amber">
            <Icon name="bottle" size={18} color="var(--amber)" className="ci" />
            <div className="grow">
              <div className="ct">향료 잔량이 {m.level}%로 낮아요</div>
              <div className="cd">예상 소진 {m.refillDate} · 지금 리필을 주문하면 향이 끊기지 않아요.</div>
            </div>
            <Icon name="chevron" size={16} color="var(--amber)" />
          </div>
        </a>
      )}

      {/* KPI */}
      <div className="grid g2" style={{ marginTop: 12 }}>
        <Stat icon="star" label="향 만족도" value={m.sat} unit="/5" sub={`누적 피드백 ${m.fbCount}건`} tone="green" href="#/feedback" />
        <Stat icon="wave" label="TVOC 안전" value={m.tvoc} unit="ppb" sub={m.tvoc < 300 ? '권장 < 300 · 정상' : '주의'} tone={m.tvoc < 300 ? 'green' : 'amber'} />
        <Stat icon="leaf" label="향료 절감" value={m.saving} unit="%" sub="AI 제어 기반" tone="org" />
        <Stat icon="device" label="디바이스" value={`${m.devOnline}/${m.devTotal}`} unit="대" sub={m.devOnline === m.devTotal ? '전체 정상' : '점검 필요'} tone={m.devOnline === m.devTotal ? 'green' : 'amber'} href="#/devices" />
      </div>

      {/* 빠른 실행 */}
      <div className="qa" style={{ marginTop: 12 }}>
        {[['store', 'cart', '향 주문'], ['transparency', 'flask', '전성분'], ['feedback', 'star', '피드백'], ['support', 'chat', '문의하기']].map(([id, ic, lb]) => (
          <a key={id} href={'#/' + id}><span className="qi"><Icon name={ic} size={19} /></span><span>{lb}</span></a>
        ))}
      </div>

      <div className="cols desk21" style={{ marginTop: 12 }}>
        {/* AI 발향 요약 */}
        <Card title="오늘의 AI 발향 요약" icon="sliders">
          <div className="mrow"><span className="k">분사 주기 (L1)</span><span className="v">ON 600s / OFF 300s</span></div>
          <div className="mrow"><span className="k">적응 보상 (L2)</span><span className="v" style={{ color: 'var(--org-d)' }}>+12%</span></div>
          <div className="mrow"><span className="k">향 로테이션 (L3)</span><span className="v">시트러스 → 우디</span></div>
          <div className="callout org" style={{ marginTop: 12 }}>
            <Icon name="dot" size={16} color="var(--org-d)" className="ci" />
            <div><div className="ct">재실 +18% · 습도 하강 반영</div>
              <div className="cd">점심시간대 후각 적응을 반영해 강도를 자동 보정했어요. 예상 만족도 +11%.</div></div>
          </div>
        </Card>

        {/* 안전 VOC */}
        <Card title="실내 공기 안전 (TVOC)" icon="shield" more="자세히" moreHref="#/report">
          <LineChart data={site.voc} max={900} threshold={300} safeBand={300} color={m.danger ? 'var(--red)' : 'var(--org)'} height={140} />
          <div className="flex" style={{ justifyContent: 'space-between', marginTop: 10 }}>
            <div><div className="tiny">현재</div><b style={{ fontSize: 15, color: 'var(--org-d)' }}>● {m.tvoc} ppb</b></div>
            <div><div className="tiny">안전 상한</div><b style={{ fontSize: 15 }}>300 ppb</b></div>
            <div><div className="tiny">자동 개입</div><b style={{ fontSize: 15 }}>0건</b></div>
          </div>
        </Card>
      </div>

      {/* 최근 피드백 */}
      <Card title="최근 이용자 피드백" icon="star" more="전체 보기" moreHref="#/feedback" style={{ marginTop: 12 }}>
        {fb.slice(0, 3).map((f) => {
          const sc = scentColor(f.scent)
          return (
            <div key={f.id} className="flex" style={{ padding: '10px 0', borderTop: '1px solid #F1F3F5', gap: 11 }}>
              <span className="zsw" style={{ background: sc.bg, width: 30, height: 30 }}><i style={{ background: sc.c, width: 10, height: 10 }} /></span>
              <div className="grow" style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.text}</div>
                <div className="tiny" style={{ marginTop: 2 }}>{f.zone} · {f.user} · {f.time}</div>
              </div>
              {f.vote === 'up' ? <Tag tone="green">👍 좋아요</Tag> : <Tag tone="amber">〰 줄여요</Tag>}
            </div>
          )
        })}
      </Card>

      {/* 진행 중 문의 */}
      {openTickets.length > 0 && (
        <Card title="진행 중인 문의" icon="chat" more="고객센터" moreHref="#/support" style={{ marginTop: 12 }}>
          {openTickets.map((t) => (
            <a key={t.id} href="#/support" className="flex" style={{ padding: '11px 0', borderTop: '1px solid #F1F3F5', gap: 10 }}>
              <div className="grow" style={{ minWidth: 0 }}>
                <b style={{ fontSize: 13.5, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</b>
                <div className="tiny">{t.id} · {t.cat} · {t.time}</div>
              </div>
              <Tag tone={t.status === '미답변' ? 'amber' : 'org'}>{t.status}</Tag>
            </a>
          ))}
        </Card>
      )}
    </Shell>
  )
}
