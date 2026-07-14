import React, { useState } from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { scentColor, ingredientsFor } from '../data.js'

export default function Transparency() {
  const { site } = useSite()
  const [zi, setZi] = useState(0)
  const zone = site.zones[zi]
  const sc = scentColor(zone.scent)
  const ing = ingredientsFor(zone.scent)
  const allergens = ing.filter((x) => x.allergen).length
  // 상쾌함 지수(0~10) — TVOC가 낮을수록 높음
  const fresh = Math.max(3, Math.round(10 - site.m.tvoc / 45))

  return (
    <Shell active="transparency" title="전성분 · 향 투명성" sub={`${site.name} · 배치 CoA · 정품 인증`}>
      {/* 구역 선택 */}
      <div className="segwrap">
        <div className="seg">
          {site.zones.map((z, i) => (
            <button key={z.name} className={zi === i ? 'on' : ''} onClick={() => setZi(i)}>{z.name}</button>
          ))}
        </div>
      </div>

      {/* 현재 향 */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ background: `linear-gradient(135deg, ${sc.bg}, #fff 72%)`, padding: '18px 18px 16px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="zsw" style={{ width: 52, height: 52, background: '#fff', boxShadow: 'var(--sh-2)' }}><i style={{ background: sc.c, width: 22, height: 22 }} /></span>
          <div className="grow">
            <div className="tiny">현재 향 · {zone.name}</div>
            <b style={{ fontSize: 20, letterSpacing: '-0.03em' }}>{zone.scent}</b>
            <div className="tiny" style={{ marginTop: 2 }}>발향 강도 {Math.round(zone.level * 0.62)}% · 만족도 {zone.sat}/5</div>
          </div>
          <span className="pill ok"><Icon name="verified" size={13} /> 정품</span>
        </div>
        <div style={{ padding: '14px 18px 16px' }}>
          <div className="flex" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>상쾌함 지수</span>
            <b style={{ color: 'var(--org-d)' }}>{fresh >= 8 ? '좋음' : fresh >= 5 ? '보통' : '주의'} · {fresh}/10</b>
          </div>
          <div className="dots">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="dotcell" style={{ background: i < fresh ? sc.c : '#EDEFF2' }} />
            ))}
          </div>
        </div>
      </div>

      {/* 전성분 표 */}
      <Card title="전성분 공개" icon="flask" more={`알레르겐 ${allergens}`} style={{ marginTop: 12 }}>
        <div className="tiny" style={{ marginBottom: 8 }}>제품에 사용된 모든 성분을 투명하게 공개합니다. (IFRA 기준 준수)</div>
        <div className="ingr-head"><span>성분명</span><span>농도(%)</span><span>알레르겐</span></div>
        {ing.map((x) => (
          <div className="ingr-row" key={x.name}>
            <span className="ingr-name">{x.name}</span>
            <span className="ingr-pct price">{x.pct.toFixed(2)}</span>
            <span>{x.allergen ? <Tag tone="amber">알레르겐</Tag> : <span className="tiny">–</span>}</span>
          </div>
        ))}
        <a className="ingr-coa" href="#/support">
          <Icon name="report" size={16} color="var(--org-d)" /> 배치 CoA(성적서) 보기 <Icon name="chevron" size={15} color="var(--faint)" style={{ marginLeft: 'auto' }} />
        </a>
      </Card>

      {/* 정품 인증 */}
      <div className="callout green" style={{ marginTop: 12 }}>
        <Icon name="verified" size={18} color="var(--green)" className="ci" />
        <div className="grow"><div className="ct">NFC 정품 인증 · 이 배치는 정품입니다</div>
          <div className="cd">배치번호 B-2607-{String(zi + 12).padStart(2, '0')} · 마지막 업데이트 2026.07.13 14:35</div></div>
      </div>

      {/* 피드백 연결 */}
      <Card style={{ marginTop: 12 }}>
        <div className="flex" style={{ gap: 12 }}>
          <span className="card-ico"><Icon name="star" size={15} /></span>
          <div className="grow"><b style={{ fontSize: 14 }}>이 향, 어떻게 느끼시나요?</b><div className="tiny">이용자 반응을 보고 향을 조정 요청할 수 있어요.</div></div>
          <a className="btn sm ghost" href="#/feedback">피드백</a>
        </div>
      </Card>
    </Shell>
  )
}
