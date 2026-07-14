import React from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { scentColor } from '../data.js'

export default function Devices() {
  const { site } = useSite()
  const need = site.devices.filter((d) => d.tone !== 'green')

  return (
    <Shell active="devices" title="디바이스" sub={`${site.name} · 총 ${site.devices.length}대 · 정상 ${site.m.devOnline}대`}>
      {need.length > 0 && (
        <div className="callout amber" style={{ marginBottom: 12 }}>
          <Icon name="device" size={18} color="var(--amber)" className="ci" />
          <div className="grow">
            <div className="ct">점검이 필요한 기기 {need.length}대</div>
            <div className="cd">{need.map((d) => d.id).join(', ')} · 고객센터에 문의하면 방문 점검을 예약해 드려요.</div>
          </div>
          <a className="btn sm" href="#/support">문의</a>
        </div>
      )}

      <div className="cols desk2">
        {site.devices.map((d) => {
          const sc = scentColor(d.cartridge)
          const low = d.level < 30
          return (
            <Card key={d.id}>
              <div className="flex" style={{ gap: 11, marginBottom: 12 }}>
                <span className="zsw" style={{ background: sc.bg, width: 40, height: 40 }}><Icon name="device" size={18} color={sc.c} /></span>
                <div className="grow" style={{ minWidth: 0 }}>
                  <b style={{ fontSize: 14.5 }}>{d.id}</b>
                  <div className="tiny">{d.model} · {d.zone}</div>
                </div>
                <Tag tone={d.tone}>{d.status}</Tag>
              </div>
              <div className="mrow"><span className="k"><Icon name="bottle" size={14} /> 카트리지</span><span className="v">{d.cartridge}</span></div>
              <div className="mrow"><span className="k"><Icon name="wave" size={14} /> 잔량</span>
                <span className="v grow" style={{ marginLeft: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="ztrack grow" style={{ marginTop: 0 }}><span className="zfill" style={{ width: d.level + '%', background: low ? 'var(--amber)' : sc.c }} /></span>
                  <span style={{ width: 40, textAlign: 'right', color: low ? 'var(--amber)' : undefined }}>{d.level}%</span>
                </span>
              </div>
              <div className="mrow"><span className="k"><Icon name="wifi" size={14} /> 연결 상태</span><span className="v">{d.wifi}</span></div>
              {low && <a className="btn ghost sm block" href="#/refill" style={{ marginTop: 12 }}><Icon name="bottle" size={14} /> 이 기기 리필 주문</a>}
            </Card>
          )
        })}
      </div>

      <div className="callout green" style={{ marginTop: 12 }}>
        <Icon name="shield" size={18} color="var(--green)" className="ci" />
        <div><div className="ct">오프라인이어도 안전은 유지돼요</div>
          <div className="cd">기기가 잠시 연결이 끊겨도 로컬 안전모드로 발향·TVOC 감시를 계속합니다.</div></div>
      </div>
    </Shell>
  )
}
