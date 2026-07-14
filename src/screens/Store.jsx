import React, { useState } from 'react'
import { Shell, Card, Icon, Tag, Donut, useSite } from '../ui.jsx'
import {
  CATALOG, SCENT_FAMILIES, CASE_COLORS, BASE_TYPES, VOLUMES, STRENGTHS,
  SCENT_COLORS, scentColor, ingredientsFor,
} from '../data.js'

const won = (n) => '₩' + n.toLocaleString()
const SCENT_OPTIONS = Object.keys(SCENT_COLORS)
const isDark = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return (0.299 * r + 0.587 * g + 0.114 * b) < 150
}

export default function Store({ route }) {
  const { site } = useSite()
  const [tab, setTab] = useState(route === 'refill' ? '빠른 리필' : '카탈로그')
  const [placed, setPlaced] = useState(null)

  if (placed) return <Done site={site} order={placed} onReset={() => setPlaced(null)} />

  return (
    <Shell active="store" title="향 주문 · 스토어" sub={`${site.name} · 제조향 · 커스텀 · 빠른 리필`}>
      <div className="segwrap">
        <div className="seg">
          {['카탈로그', '커스텀 제작', '빠른 리필'].map((t) => (
            <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>

      {tab === '카탈로그' && <Catalog onOrder={setPlaced} />}
      {tab === '커스텀 제작' && <Custom onOrder={setPlaced} />}
      {tab === '빠른 리필' && <Refill site={site} onOrder={setPlaced} />}
    </Shell>
  )
}

/* ============== 카탈로그 (쇼핑몰) ============== */
function Catalog({ onOrder }) {
  const [fam, setFam] = useState('전체')
  const [cart, setCart] = useState({})
  const list = CATALOG.filter((p) => fam === '전체' || p.family === fam)
  const set = (id, d) => setCart((c) => { const v = Math.max(0, (c[id] || 0) + d); const n = { ...c, [id]: v }; if (!v) delete n[id]; return n })
  const items = Object.entries(cart)
  const totalQty = items.reduce((a, [, q]) => a + q, 0)
  const totalPrice = items.reduce((a, [id, q]) => a + q * CATALOG.find((p) => p.id === id).price, 0)

  const order = () => onOrder({
    kind: '카탈로그', title: '제조향 주문',
    lines: items.map(([id, q]) => { const p = CATALOG.find((x) => x.id === id); return `${p.name} × ${q}` }),
    qty: totalQty, price: totalPrice,
  })

  return (
    <>
      <div className="callout org" style={{ marginBottom: 12 }}>
        <Icon name="sparkle" size={18} color="var(--org-d)" className="ci" />
        <div><div className="ct">숙련 조향사가 만든 제조향 {CATALOG.length}종</div>
          <div className="cd">공간·분위기에 맞는 향을 담아 바로 주문하거나, ‘커스텀 제작’에서 세밀하게 조절할 수 있어요.</div></div>
      </div>

      <div className="segwrap">
        <div className="seg">
          {['전체', ...SCENT_FAMILIES].map((f) => (
            <button key={f} className={fam === f ? 'on' : ''} onClick={() => setFam(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="cols desk2">
        {list.map((p) => {
          const sc = scentColor(p.name)
          const q = cart[p.id] || 0
          return (
            <div key={p.id} className="prod">
              <div className="prod-art" style={{ background: `linear-gradient(135deg, ${sc.bg}, #fff)` }}>
                <span className="prod-bottle" style={{ background: `linear-gradient(160deg, ${sc.c}, ${sc.c}cc)` }}>
                  <Icon name="bottle" size={24} color="#fff" />
                </span>
                {p.best && <span className="prod-best"><Icon name="star" size={11} /> 인기</span>}
              </div>
              <div className="prod-body">
                <div className="flex" style={{ gap: 6 }}><b style={{ fontSize: 14.5 }}>{p.name}</b><Tag tone="gray">{p.family}</Tag></div>
                <div className="tiny" style={{ marginTop: 3 }}>{p.notes}</div>
                <div className="prod-desc">{p.desc}</div>
                <div className="flex" style={{ marginTop: 10 }}>
                  <b className="price" style={{ fontSize: 15 }}>{won(p.price)}</b>
                  {q === 0
                    ? <button className="btn sm" style={{ marginLeft: 'auto' }} onClick={() => set(p.id, 1)}><Icon name="plus" size={14} /> 담기</button>
                    : <span className="qty" style={{ marginLeft: 'auto' }}>
                        <button onClick={() => set(p.id, -1)}><Icon name="minus" size={15} /></button>
                        <span className="n">{q}</span>
                        <button onClick={() => set(p.id, 1)}><Icon name="plus" size={15} /></button>
                      </span>}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {totalQty > 0 && (
        <div className="cartbar">
          <div><div className="tiny">장바구니 {totalQty}개</div><b className="price" style={{ fontSize: 18 }}>{won(totalPrice)}</b></div>
          <button className="btn" onClick={order}><Icon name="cart" size={16} /> 주문하기</button>
        </div>
      )}
    </>
  )
}

/* ============== 커스텀 제작 ============== */
function Custom({ onOrder }) {
  const [base, setBase] = useState('프레시 시트러스')
  const [strength, setStrength] = useState(2)
  const [baseIdx, setBaseIdx] = useState(0)
  const [conc, setConc] = useState(12)
  const [volIdx, setVolIdx] = useState(0)
  const [caseIdx, setCaseIdx] = useState(0)
  const [qty, setQty] = useState(1)

  const sc = scentColor(base)
  const vol = VOLUMES[volIdx]
  const bt = BASE_TYPES[baseIdx]
  const cc = CASE_COLORS[caseIdx]
  const unit = Math.round((vol.base * (1 + (conc - 12) * 0.02) + bt.add) / 100) * 100
  const total = unit * qty
  const ing = ingredientsFor(base)

  const order = () => onOrder({
    kind: '커스텀', title: '커스텀 향 제작 주문',
    lines: [
      `베이스 향 · ${base}`,
      `발향 강도 · ${STRENGTHS[strength]}`,
      `원액 · ${bt.name}(${bt.sub}) · 농도 ${conc}%`,
      `용량 · ${vol.label} · 케이스 ${cc.name}`,
    ],
    qty, price: total,
  })

  return (
    <>
      {/* 라이브 미리보기 */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="cst-preview" style={{ background: `linear-gradient(135deg, ${sc.bg}, #fff 70%)` }}>
          <div className="cst-cart" style={{ background: cc.hex, color: isDark(cc.hex) ? '#fff' : '#20242E' }}>
            <span className="cst-band" style={{ background: sc.c }} />
            <div className="cst-label">
              <small>CUSTOM BLEND</small>
              <b>{base}</b>
              <span>{STRENGTHS[strength]} · 농도 {conc}%</span>
            </div>
          </div>
          <div className="cst-meta">
            <div><div className="tiny">원액</div><b>{bt.name}</b></div>
            <div><div className="tiny">용량</div><b>{vol.label}</b></div>
            <div><div className="tiny">케이스</div><b>{cc.name}</b></div>
          </div>
        </div>
      </div>

      {/* 베이스 향 */}
      <Card title="베이스 향" icon="florist" style={{ marginTop: 12 }}>
        <div className="flex wrap" style={{ gap: 8 }}>
          {SCENT_OPTIONS.map((s) => {
            const c = scentColor(s)
            return (
              <button key={s} className={'scentchip' + (base === s ? ' on' : '')} onClick={() => setBase(s)}>
                <i style={{ background: c.c }} /> {s}
              </button>
            )
          })}
        </div>
      </Card>

      {/* 발향 강도 */}
      <Card title="발향 강도" icon="wave" style={{ marginTop: 12 }}>
        <input className="slider" type="range" min={0} max={4} step={1} value={strength} onChange={(e) => setStrength(+e.target.value)} />
        <div className="slider-legend"><span>약함</span><b style={{ color: 'var(--org-d)' }}>{STRENGTHS[strength]}</b><span>강함</span></div>
      </Card>

      {/* 원액 · 농도 */}
      <Card title="원액 타입 · 농도" icon="flask" style={{ marginTop: 12 }}>
        <div className="cols desk2" style={{ gap: 10 }}>
          {BASE_TYPES.map((b, i) => (
            <button key={b.id} className={'optcard' + (baseIdx === i ? ' on' : '')} onClick={() => setBaseIdx(i)}>
              <div className="flex" style={{ justifyContent: 'space-between' }}>
                <b>{b.name} <span className="tiny" style={{ fontWeight: 600 }}>· {b.sub}</span></b>
                {b.add > 0 && <span className="tiny">+{won(b.add)}</span>}
              </div>
              <div className="tiny" style={{ marginTop: 4 }}>{b.desc}</div>
            </button>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
            <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>원액 농도</span>
            <b className="price" style={{ fontSize: 15, color: 'var(--org-d)' }}>{conc}%</b>
          </div>
          <input className="slider" type="range" min={6} max={24} step={1} value={conc} onChange={(e) => setConc(+e.target.value)} />
          <div className="slider-legend"><span>6% · 은은/경제형</span><span>24% · 진함/오래감</span></div>
        </div>
      </Card>

      {/* 용량 · 케이스 색 */}
      <Card title="용량 · 케이스 색" icon="palette" style={{ marginTop: 12 }}>
        <div className="cols desk2" style={{ gap: 10 }}>
          {VOLUMES.map((v, i) => (
            <button key={v.ml} className={'optcard' + (volIdx === i ? ' on' : '')} onClick={() => setVolIdx(i)}>
              <div className="flex" style={{ justifyContent: 'space-between' }}><b>{v.label}</b><span className="tiny">{won(v.base)}~</span></div>
              <div className="tiny" style={{ marginTop: 4 }}>{v.sub}</div>
            </button>
          ))}
        </div>
        <div className="tiny" style={{ margin: '16px 0 9px', fontWeight: 600, color: 'var(--sub)' }}>케이스 색상</div>
        <div className="swatches">
          {CASE_COLORS.map((c, i) => (
            <button key={c.name} className={'swatch' + (caseIdx === i ? ' on' : '')} onClick={() => setCaseIdx(i)} title={c.name}>
              <span style={{ background: c.hex }}>{caseIdx === i && <Icon name="check" size={16} color={isDark(c.hex) ? '#fff' : '#20242E'} />}</span>
              <small>{c.name}</small>
            </button>
          ))}
        </div>
      </Card>

      {/* 전성분 미리보기 (투명성 연동) */}
      <Card title="예상 전성분" icon="verified" more="투명성 안내" moreHref="#/transparency" style={{ marginTop: 12 }}>
        <div className="tiny" style={{ marginBottom: 6 }}>IFRA 기준 준수 · 농도에 따라 성분비가 조정됩니다. 최종 배치 CoA는 제작 후 제공됩니다.</div>
        {ing.slice(0, 4).map((x) => (
          <div className="mrow" key={x.name}>
            <span className="k">{x.name}{x.allergen && <Tag tone="amber">알레르겐</Tag>}</span>
            <span className="v">{x.pct}%</span>
          </div>
        ))}
      </Card>

      {/* 요약 · 주문 */}
      <Card style={{ marginTop: 12 }}>
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <span className="muted" style={{ fontSize: 13.5, fontWeight: 600 }}>수량</span>
          <span className="qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}><Icon name="minus" size={15} /></button>
            <span className="n">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)}><Icon name="plus" size={15} /></button>
          </span>
        </div>
        <div className="mrow" style={{ marginTop: 6 }}><span className="k">개당 가격</span><span className="v">{won(unit)}</span></div>
        <div className="mrow"><span className="k">결제 예정</span><span className="v price" style={{ fontSize: 17, color: 'var(--org-d)' }}>{won(total)}</span></div>
        <button className="btn block" style={{ marginTop: 14 }} onClick={order}><Icon name="cart" size={16} /> 커스텀 향 주문하기</button>
        <div className="center tiny" style={{ marginTop: 8 }}>제작 향은 전담 매니저 검토 후 5~7일 내 방문 설치됩니다.</div>
      </Card>
    </>
  )
}

/* ============== 빠른 리필 ============== */
function Refill({ site, onOrder }) {
  const byCart = {}
  site.devices.forEach((d) => {
    if (!byCart[d.cartridge]) byCart[d.cartridge] = { scent: d.cartridge, count: 0, min: 100 }
    byCart[d.cartridge].count += 1
    byCart[d.cartridge].min = Math.min(byCart[d.cartridge].min, d.level)
  })
  const its = Object.values(byCart)
  const [qty, setQty] = useState(() => its.reduce((o, it) => ({ ...o, [it.scent]: it.min < 30 ? it.count : 0 }), {}))
  const [regular, setRegular] = useState(true)
  const total = Object.values(qty).reduce((a, b) => a + b, 0)
  const price = total * 28000
  const set = (s, d) => setQty((q) => ({ ...q, [s]: Math.max(0, (q[s] || 0) + d) }))

  const order = () => onOrder({
    kind: '빠른 리필', title: '카트리지 리필 주문',
    lines: Object.entries(qty).filter(([, q]) => q > 0).map(([s, q]) => `${s} × ${q}`),
    qty: total, price, regular,
  })

  return (
    <>
      {its.some((it) => it.min < 30) && (
        <div className="callout amber" style={{ marginBottom: 12 }}>
          <Icon name="bottle" size={18} color="var(--amber)" className="ci" />
          <div><div className="ct">잔량이 낮은 향료를 미리 담아뒀어요</div>
            <div className="cd">현재 기기에 설치된 향과 동일한 제조향입니다. 수량만 조정해 주문하세요.</div></div>
        </div>
      )}
      <Card title="현재 기기 향료" icon="bottle">
        {its.map((it) => {
          const sc = scentColor(it.scent); const low = it.min < 30
          return (
            <div key={it.scent} className="flex" style={{ padding: '13px 0', borderTop: '1px solid #F2F3F5', gap: 12 }}>
              <span className="zsw" style={{ background: sc.bg, width: 40, height: 40 }}><i style={{ background: sc.c, width: 14, height: 14 }} /></span>
              <div className="grow" style={{ minWidth: 0 }}>
                <div className="flex" style={{ gap: 6 }}><b style={{ fontSize: 14 }}>{it.scent}</b>{low && <Tag tone="amber">잔량 {it.min}%</Tag>}</div>
                <div className="tiny">기기 {it.count}대 · {won(28000)}/개</div>
              </div>
              <span className="qty">
                <button onClick={() => set(it.scent, -1)}><Icon name="minus" size={15} /></button>
                <span className="n">{qty[it.scent] || 0}</span>
                <button onClick={() => set(it.scent, 1)}><Icon name="plus" size={15} /></button>
              </span>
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
      <Card style={{ marginTop: 12 }}>
        <div className="mrow" style={{ borderTop: 'none' }}><span className="k">총 수량</span><span className="v">{total}개</span></div>
        <div className="mrow"><span className="k">배송</span><span className="v" style={{ color: 'var(--green-d)' }}>무료 방문 설치</span></div>
        <div className="mrow"><span className="k">결제 예정</span><span className="v price" style={{ fontSize: 17, color: 'var(--org-d)' }}>{won(price)}</span></div>
        <button className="btn block" style={{ marginTop: 14 }} disabled={total === 0} onClick={order}>
          <Icon name="box" size={16} /> {total === 0 ? '수량을 선택하세요' : `${total}개 주문하기`}
        </button>
      </Card>
    </>
  )
}

/* ============== 주문 완료 ============== */
function Done({ site, order, onReset }) {
  return (
    <Shell active="store" title="주문 완료" sub={`${site.name} · 주문번호 OD-5531`}>
      <Card>
        <div className="center" style={{ padding: '10px 0 4px' }}>
          <span className="ava" style={{ width: 58, height: 58, background: 'var(--org-soft)', color: 'var(--org-d)', margin: '0 auto 12px' }}><Icon name="check" size={28} color="var(--org-d)" /></span>
          <h2 style={{ fontSize: 19, margin: '0 0 4px' }}>{order.title}이 접수되었어요</h2>
          <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>{order.kind} · {order.qty}개 · 방문 배송·설치</p>
        </div>
        <div className="steps" style={{ marginTop: 22 }}>
          <div className="st done"><span className="sdot"><Icon name="check" size={15} /></span><span className="sl">주문접수</span></div>
          <div className="bar" />
          <div className="st now"><span className="sdot">2</span><span className="sl">{order.kind === '커스텀' ? '제작중' : '준비중'}</span></div>
          <div className="bar" />
          <div className="st"><span className="sdot">3</span><span className="sl">방문배송</span></div>
        </div>
        <hr className="hr" />
        {order.lines.map((l, i) => (
          <div className="mrow" key={i}><span className="k">{i === 0 ? '구성' : ''}</span><span className="v" style={{ fontWeight: 600, textAlign: 'right' }}>{l}</span></div>
        ))}
        <div className="mrow"><span className="k">결제 예정</span><span className="v price" style={{ color: 'var(--org-d)' }}>{won(order.price)}</span></div>
        <a className="btn block" href="#/mypage" style={{ marginTop: 14 }}>마이페이지에서 주문내역 보기</a>
        <button className="btn ghost block" style={{ marginTop: 8 }} onClick={onReset}>계속 쇼핑하기</button>
      </Card>
    </Shell>
  )
}
