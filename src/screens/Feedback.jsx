import React, { useState } from 'react'
import { Shell, Card, Icon, Donut, Tag, useSite } from '../ui.jsx'
import { FEEDBACK, scentColor } from '../data.js'

const FILTERS = ['전체', '줄여요', '좋아요']

export default function Feedback() {
  const { site } = useSite()
  const all = FEEDBACK[site.id] || []
  const [filter, setFilter] = useState('전체')
  const [reqOpen, setReqOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [zone, setZone] = useState(site.zones[0].name)
  const [target, setTarget] = useState('조금 약하게')

  const rows = all.filter((f) => filter === '전체' || (filter === '줄여요' ? f.vote === 'down' : f.vote === 'up'))
  const pos = all.filter((f) => f.vote === 'up').length
  const posRate = all.length ? Math.round((pos / all.length) * 100) : 0
  const down = all.length - pos

  return (
    <Shell active="feedback" title="이용자 피드백" sub={`${site.name} · 누적 ${site.m.fbCount}건 · 이번 주 ${all.length}건`}>
      {/* 요약 */}
      <Card>
        <div className="flex" style={{ gap: 18 }}>
          <Donut value={posRate} max={100} size={112} color="var(--org)" center={posRate + '%'} sub="긍정 반응" />
          <div className="grow">
            <div className="mrow" style={{ borderTop: 'none' }}><span className="k"><Icon name="star" size={14} /> 평균 만족도</span><span className="v">{site.m.sat} / 5</span></div>
            <div className="mrow"><span className="k">👍 좋아요</span><span className="v" style={{ color: 'var(--green)' }}>{pos}건</span></div>
            <div className="mrow"><span className="k">〰 줄여요</span><span className="v" style={{ color: 'var(--amber)' }}>{down}건</span></div>
          </div>
        </div>
      </Card>

      {/* 향 조정 요청 */}
      <Card style={{ marginTop: 12, borderColor: '#F7DFCC' }}>
        <div className="flex" onClick={() => { setReqOpen((v) => !v); setSent(false) }}>
          <span className="card-ico"><Icon name="sliders" size={15} /></span>
          <div className="grow"><b style={{ fontSize: 14.5 }}>향 조정 요청</b><div className="tiny">이용자 반응을 반영해 특정 구역 강도를 조정 요청</div></div>
          <Icon name="chevron" size={16} color="var(--faint)" style={{ transform: reqOpen ? 'rotate(90deg)' : 'none' }} />
        </div>
        {reqOpen && !sent && (
          <div style={{ marginTop: 14 }}>
            <div className="field">
              <label>구역</label>
              <select className="input" value={zone} onChange={(e) => setZone(e.target.value)}>
                {site.zones.map((z) => <option key={z.name}>{z.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label>원하는 향 강도</label>
              <div className="flex wrap" style={{ gap: 8 }}>
                {['훨씬 약하게', '조금 약하게', '지금 유지', '조금 강하게'].map((t) => (
                  <button key={t} className={'chipbtn' + (target === t ? ' on' : '')} onClick={() => setTarget(t)}>{t}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>메모 (선택)</label>
              <textarea className="textarea" placeholder="예) 오전 출근 시간대에만 약하게 해주세요." />
            </div>
            <button className="btn block" onClick={() => setSent(true)}><Icon name="send" size={15} /> 조정 요청 보내기</button>
            <div className="center tiny" style={{ marginTop: 8 }}>요청은 전담 매니저에게 접수되어 안전 범위 내에서 반영됩니다.</div>
          </div>
        )}
        {sent && (
          <div className="callout green" style={{ marginTop: 14 }}>
            <Icon name="check" size={18} color="var(--green)" className="ci" />
            <div><div className="ct">요청이 접수되었어요</div>
              <div className="cd">{zone} · “{target}” · 담당 매니저가 확인 후 반영하며, 고객센터에서 진행 상황을 볼 수 있어요.</div></div>
          </div>
        )}
      </Card>

      {/* 필터 */}
      <div className="segwrap" style={{ marginTop: 14 }}>
        <div className="seg">
          {FILTERS.map((f) => <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
      </div>

      {/* 리스트 */}
      {rows.map((f) => {
        const sc = scentColor(f.scent)
        return (
          <div key={f.id} className="fbitem">
            <div className="fbhead">
              <span className="ava">{f.user.slice(0, 1)}</span>
              <div className="fbmeta">
                <b>{f.user} <span className="tiny" style={{ fontWeight: 500 }}>· {f.role}</span></b>
                <small>{f.zone} · {f.time}</small>
              </div>
              {f.vote === 'up' ? <Tag tone="green">👍 좋아요</Tag> : <Tag tone="amber">〰 줄여요</Tag>}
            </div>
            <div className="fbtext">{f.text}</div>
            <div className="fbtags">
              <span className="zsw" style={{ background: sc.bg, width: 22, height: 22, borderRadius: 7 }}><i style={{ background: sc.c, width: 8, height: 8 }} /></span>
              <Tag tone="gray">{f.scent}</Tag>
              <Tag tone={f.power === '강해요' ? 'red' : f.power === '약해요' ? 'gray' : 'green'}>{f.power}</Tag>
            </div>
          </div>
        )
      })}
      {rows.length === 0 && <div className="center muted" style={{ padding: 30, fontSize: 13 }}>해당하는 피드백이 없습니다.</div>}
    </Shell>
  )
}
