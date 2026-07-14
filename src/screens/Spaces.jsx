import React, { useState } from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { scentColor } from '../data.js'

export default function Spaces() {
  const { site } = useSite()
  const [open, setOpen] = useState(null)

  return (
    <Shell active="spaces" title="공간 현황" sub={`${site.name} · 구역 ${site.zones.length}곳 · 디바이스 ${site.m.devTotal}대`}>
      <div className="callout org" style={{ marginBottom: 12 }}>
        <Icon name="sliders" size={18} color="var(--org-d)" className="ci" />
        <div className="grow">
          <div className="ct">향 강도는 AI가 자동으로 조절해요</div>
          <div className="cd">재실 인원·습도·후각 적응을 반영합니다. 특정 구역을 조정하고 싶으면 “향 조정 요청”을 보내세요.</div>
        </div>
      </div>

      <div className="cols desk2">
        {site.zones.map((z, i) => {
          const sc = scentColor(z.scent)
          const low = z.level < 30
          const isOpen = open === i
          return (
            <Card key={z.name} style={{ padding: 0, overflow: 'hidden' }}>
              <div className="flex" style={{ padding: 15, gap: 12 }} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="zsw" style={{ background: sc.bg, width: 42, height: 42 }}><i style={{ background: sc.c, width: 15, height: 15 }} /></span>
                <div className="grow" style={{ minWidth: 0 }}>
                  <div className="flex" style={{ gap: 7 }}>
                    <b style={{ fontSize: 15 }}>{z.name}</b>
                    {low && <Tag tone="amber">리필 필요</Tag>}
                  </div>
                  <div className="tiny" style={{ marginTop: 2 }}>{z.scent} · 디바이스 {z.dev}대 · 만족도 {z.sat}/5</div>
                </div>
                <Icon name="chevron" size={16} color="var(--faint)" style={{ transform: isOpen ? 'rotate(90deg)' : 'none' }} />
              </div>
              <div style={{ padding: '0 15px 15px' }}>
                <div className="flex" style={{ gap: 10 }}>
                  <div className="ztrack grow" style={{ marginTop: 0 }}>
                    <div className="zfill" style={{ width: z.level + '%', background: low ? 'var(--amber)' : sc.c }} />
                  </div>
                  <span className="znum" style={{ color: low ? 'var(--amber)' : 'var(--ink)' }}>{z.level}%</span>
                </div>
              </div>
              {isOpen && (
                <div style={{ padding: '4px 15px 16px', borderTop: '1px solid var(--line)' }}>
                  <div className="mrow"><span className="k"><Icon name="wave" size={14} /> 발향 강도</span><span className="v">{Math.round(z.level * 0.62)}%</span></div>
                  <div className="mrow"><span className="k"><Icon name="bottle" size={14} /> 향료 잔량</span><span className="v" style={{ color: low ? 'var(--amber)' : undefined }}>{z.level}%</span></div>
                  <div className="mrow"><span className="k"><Icon name="star" size={14} /> 이용자 만족도</span><span className="v">{z.sat} / 5</span></div>
                  <div className="mrow"><span className="k"><Icon name="device" size={14} /> 디바이스</span><span className="v">{z.dev}대 정상</span></div>
                  <div className="flex" style={{ gap: 8, marginTop: 12 }}>
                    <a className="btn ghost sm grow" href="#/feedback" style={{ justifyContent: 'center' }}><Icon name="sliders" size={14} /> 향 조정 요청</a>
                    {low && <a className="btn sm grow" href="#/refill" style={{ justifyContent: 'center' }}><Icon name="bottle" size={14} /> 리필 주문</a>}
                  </div>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      <Card title="이 사업장 요약" icon="building" style={{ marginTop: 12 }}>
        <div className="grid g2">
          <div className="mrow" style={{ borderTop: 'none' }}><span className="k">공기질</span><span className="v">{site.m.air}</span></div>
          <div className="mrow" style={{ borderTop: 'none' }}><span className="k">온도 / 습도</span><span className="v">{site.m.temp} / {site.m.humid}</span></div>
          <div className="mrow"><span className="k">TVOC</span><span className="v" style={{ color: 'var(--green)' }}>{site.m.tvoc} ppb</span></div>
          <div className="mrow"><span className="k">디바이스</span><span className="v">{site.m.devOnline}/{site.m.devTotal} 정상</span></div>
        </div>
      </Card>
    </Shell>
  )
}
