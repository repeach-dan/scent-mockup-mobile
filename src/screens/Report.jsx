import React, { useState } from 'react'
import { Shell, Card, Icon, Donut, MonthBars, LineChart, Tag, useSite } from '../ui.jsx'

const PERIODS = ['이번 달', '지난 달', '최근 6개월']

export default function Report() {
  const { site } = useSite()
  const m = site.m
  const [p, setP] = useState('이번 달')
  const lastMonth = site.months[site.months.length - 1].v

  return (
    <Shell active="report" title="운영 리포트" sub={`${site.name} · 2026년 7월 기준`}>
      <div className="segwrap">
        <div className="seg">
          {PERIODS.map((x) => <button key={x} className={p === x ? 'on' : ''} onClick={() => setP(x)}>{x}</button>)}
        </div>
      </div>

      {/* 헤드라인 도넛 */}
      <div className="cols desk2">
        <Card title="AI 자동제어" icon="sliders">
          <div className="flex" style={{ gap: 18 }}>
            <Donut value={m.auto} max={100} size={116} color="var(--org)" center={m.auto + '%'} sub="자동 운영" />
            <div className="grow">
              <div className="mrow" style={{ borderTop: 'none' }}><span className="k">수동 개입</span><span className="v">{100 - m.auto}%</span></div>
              <div className="mrow"><span className="k">발향 가동 시간</span><span className="v">312시간</span></div>
              <div className="mrow"><span className="k">이상 이벤트</span><span className="v" style={{ color: m.danger ? 'var(--red)' : 'var(--green)' }}>{m.danger ? '1건' : '0건'}</span></div>
            </div>
          </div>
        </Card>

        <Card title="향료 절감 · 안전" icon="leaf">
          <div className="flex" style={{ gap: 18 }}>
            <Donut value={m.saving} max={100} size={116} color="var(--org)" center={m.saving + '%'} sub="절감률" />
            <div className="grow">
              <div className="mrow" style={{ borderTop: 'none' }}><span className="k">VOC 안전동작</span><span className="v" style={{ color: 'var(--green)' }}>100%</span></div>
              <div className="mrow"><span className="k">평균 만족도</span><span className="v">{m.sat} / 5</span></div>
              <div className="mrow"><span className="k">수집 피드백</span><span className="v">{m.fbCount}건</span></div>
            </div>
          </div>
        </Card>
      </div>

      {/* 절감 추이 */}
      <Card title="월별 향료 절감률 추이" icon="report" more={`전월 대비 +${lastMonth - site.months[site.months.length - 2].v}%p`} style={{ marginTop: 12 }}>
        <MonthBars data={site.months} unit="%" />
      </Card>

      {/* VOC 안전 */}
      <Card title="실내 공기(TVOC) 안전 로그" icon="shield" style={{ marginTop: 12 }}>
        <LineChart data={site.voc} max={900} threshold={300} safeBand={300} color="var(--org)" height={150} />
        <div className="flex wrap" style={{ gap: 8, marginTop: 10 }}>
          <Tag tone="green">안전 상한 미접근</Tag>
          <Tag tone="gray">최대 {Math.max(...site.voc)} ppb</Tag>
          <Tag tone="gray">자동 분사제한 0회</Tag>
        </div>
      </Card>

      {/* 요약 */}
      <Card title="이번 달 요약" icon="check" style={{ marginTop: 12 }}>
        {[
          `AI 자동제어율 ${m.auto}%로 담당자 개입 없이 안정 운영되었습니다.`,
          `향료를 전년 대비 ${m.saving}% 절감하면서도 만족도 ${m.sat}/5를 유지했습니다.`,
          `TVOC는 안전 상한(300ppb)에 도달하지 않아 자동 분사제한이 발생하지 않았습니다.`,
          `이용자 피드백 ${m.fbCount}건 중 긍정 반응이 다수로, 로비·탕비실 만족도가 높았습니다.`,
        ].map((t, i) => (
          <div key={i} className="flex" style={{ alignItems: 'flex-start', gap: 9, padding: '8px 0', fontSize: 13.5, color: 'var(--sub)', lineHeight: 1.55 }}>
            <Icon name="check" size={16} color="var(--green)" style={{ flexShrink: 0, marginTop: 1 }} />{t}
          </div>
        ))}
        <a className="btn ghost block" href="#/support" style={{ marginTop: 12 }}><Icon name="send" size={15} /> 월간 리포트 PDF 받기</a>
        <div className="center tiny" style={{ marginTop: 8 }}>전담 매니저가 이메일·문자로 발송해 드립니다.</div>
      </Card>
    </Shell>
  )
}
