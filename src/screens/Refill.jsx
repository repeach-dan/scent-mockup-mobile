import React, { useState } from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { scentColor } from '../data.js'

const PRICE = 28000

export default function Refill() {
  const { site } = useSite()

  // 카트리지 종류별 집계 (기기 기준)
  const byCart = {}
  site.devices.forEach((d) => {
    if (!byCart[d.cartridge]) byCart[d.cartridge] = { scent: d.cartridge, count: 0, min: 100 }
    byCart[d.cartridge].count += 1
    byCart[d.cartridge].min = Math.min(byCart[d.cartridge].min, d.level)
  })
  const items = Object.values(byCart)

  const [qty, setQty] = useState(() => items.reduce((o, it) => ({ ...o, [it.scent]: it.min < 30 ? it.count : 0 }), {}))
  const [regular, setRegular] = useState(true)
  const [placed, setPlaced] = useState(false)

  const total = Object.values(qty).reduce((a, b) => a + b, 0)
  const price = total * PRICE
  const set = (s, d) => setQty((q) => ({ ...q, [s]: Math.max(0, (q[s] || 0) + d) }))

  if (placed) {
    return (
      <Shell active="refill" title="주문 완료" sub={`${site.name} · 주문번호 OD-5531`}>
        <Card>
          <div className="center" style={{ padding: '10px 0 4px' }}>
            <span className="ava" style={{ width: 56, height: 56, background: 'var(--green-soft)', color: 'var(--green)', margin: '0 auto 12px' }}><Icon name="check" size={26} color="var(--green)" /></span>
            <h2 style={{ fontSize: 19, margin: '0 0 4px' }}>주문이 접수되었어요</h2>
            <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>카트리지 {total}개 · 방문 배송·설치</p>
          </div>
          <div className="steps" style={{ marginTop: 22 }}>
            <div className="st done"><span className="sdot"><Icon name="check" size={15} /></span><span className="sl">주문접수</span></div>
            <div className="bar" />
            <div className="st now"><span className="sdot">2</span><span className="sl">준비중</span></div>
            <div className="bar" />
            <div className="st"><span className="sdot">3</span><span className="sl">방문배송</span></div>
          </div>
          <hr className="hr" />
          <div className="mrow" style={{ borderTop: 'none' }}><span className="k">예상 방문일</span><span className="v">7/16 (수) 오전</span></div>
          <div className="mrow"><span className="k">정기배송</span><span className="v">{regular ? '4주 주기 · 사용 ON' : '미설정'}</span></div>
          <div className="mrow"><span className="k">결제 예정</span><span className="v">₩{price.toLocaleString()}</span></div>
          <a className="btn block" href="#/support" style={{ marginTop: 14 }}>고객센터에서 진행 상황 보기</a>
          <a className="btn ghost block" href="#/home" style={{ marginTop: 8 }}>홈으로</a>
        </Card>
      </Shell>
    )
  }

  return (
    <Shell active="refill" title="리필 주문" sub={`${site.name} · 카트리지 잔량 기준 추천`}>
      {items.some((it) => it.min < 30) && (
        <div className="callout amber" style={{ marginBottom: 12 }}>
          <Icon name="bottle" size={18} color="var(--amber)" className="ci" />
          <div><div className="ct">잔량이 낮은 향료가 있어요</div>
            <div className="cd">추천 수량을 미리 담아뒀어요. 수량을 조정해 바로 주문하세요.</div></div>
        </div>
      )}

      <Card title="향료 카트리지" icon="bottle">
        {items.map((it) => {
          const sc = scentColor(it.scent)
          const low = it.min < 30
          return (
            <div key={it.scent} className="flex" style={{ padding: '13px 0', borderTop: '1px solid #F1F3F5', gap: 12 }}>
              <span className="zsw" style={{ background: sc.bg, width: 40, height: 40 }}><i style={{ background: sc.c, width: 14, height: 14 }} /></span>
              <div className="grow" style={{ minWidth: 0 }}>
                <div className="flex" style={{ gap: 6 }}><b style={{ fontSize: 14 }}>{it.scent}</b>{low && <Tag tone="amber">잔량 {it.min}%</Tag>}</div>
                <div className="tiny">기기 {it.count}대 · ₩{PRICE.toLocaleString()}/개</div>
              </div>
              <div className="qty">
                <button onClick={() => set(it.scent, -1)}><Icon name="minus" size={15} /></button>
                <span className="n">{qty[it.scent] || 0}</span>
                <button onClick={() => set(it.scent, +1)}><Icon name="plus" size={15} /></button>
              </div>
            </div>
          )
        })}
      </Card>

      <Card style={{ marginTop: 12 }}>
        <div className="flex">
          <span className="card-ico"><Icon name="truck" size={15} /></span>
          <div className="grow"><b style={{ fontSize: 14 }}>정기배송</b><div className="tiny">잔량 30% 이하 시 자동 주문 · 4주 주기</div></div>
          <button className={'chipbtn' + (regular ? ' on' : '')} onClick={() => setRegular((v) => !v)}>{regular ? 'ON' : 'OFF'}</button>
        </div>
      </Card>

      {/* 주문 요약 (하단 고정 느낌) */}
      <Card style={{ marginTop: 12 }}>
        <div className="mrow" style={{ borderTop: 'none' }}><span className="k">총 수량</span><span className="v">{total}개</span></div>
        <div className="mrow"><span className="k">배송</span><span className="v" style={{ color: 'var(--green)' }}>무료 방문 설치</span></div>
        <div className="mrow"><span className="k">결제 예정 금액</span><span className="v" style={{ fontSize: 17, color: 'var(--org-d)' }}>₩{price.toLocaleString()}</span></div>
        <button className="btn block" style={{ marginTop: 14 }} disabled={total === 0} onClick={() => setPlaced(true)}>
          <Icon name="box" size={16} /> {total === 0 ? '수량을 선택하세요' : `${total}개 주문하기`}
        </button>
        <div className="center tiny" style={{ marginTop: 8 }}>주문 내역은 고객센터에서 확인·문의할 수 있어요.</div>
      </Card>
    </Shell>
  )
}
