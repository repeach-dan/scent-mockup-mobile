import React, { useState } from 'react'
import { Shell, Card, Icon, Tag, useSite } from '../ui.jsx'
import { TICKETS, TICKET_CATS, catTone, ticketStatusTone, FAQ, COMPANY } from '../data.js'

const FILTERS = ['전체', '미답변', '처리중', '답변완료']

export default function Support() {
  const { site } = useSite()
  const base = TICKETS[site.id] || []
  const [tab, setTab] = useState('문의내역')
  const [filter, setFilter] = useState('전체')
  const [exp, setExp] = useState(null)
  const [faqOpen, setFaqOpen] = useState(null)

  // 새 문의 상태
  const [cat, setCat] = useState('기기 고장')
  const [title, setTitle] = useState('')
  const [drafts, setDrafts] = useState([]) // 방금 접수한 문의(로컬)

  const tickets = [...drafts, ...base]
  const rows = tickets.filter((t) => filter === '전체' || t.status === filter)
  const pending = tickets.filter((t) => t.status === '미답변').length

  const submit = () => {
    if (!title.trim()) return
    const id = 'Q-' + (3320 + drafts.length)
    setDrafts([{ id, time: '방금 전', cat, title: title.trim(), status: '미답변', site: site.name, body: title.trim(), reply: null, fresh: true }, ...drafts])
    setTitle(''); setCat('기기 고장'); setTab('문의내역'); setFilter('전체')
  }

  return (
    <Shell active="support" title="고객센터" sub={`${site.name} · 문의 ${tickets.length}건 · 미답변 ${pending}건`}>
      {/* 전담 매니저 */}
      <Card style={{ background: 'linear-gradient(135deg,#FFF6F0,#FFFCFA)', borderColor: '#F7DFCC' }}>
        <div className="flex" style={{ gap: 12 }}>
          <span className="ava" style={{ width: 44, height: 44, background: 'var(--org)', color: '#fff', fontSize: 16 }}>{COMPANY.csManager.slice(0, 1)}</span>
          <div className="grow">
            <b style={{ fontSize: 15 }}>{COMPANY.csManager} 매니저</b>
            <div className="tiny">{COMPANY.name} 전담 · 향 관리사</div>
          </div>
          <a className="btn sm ghost" href={'tel:' + COMPANY.csPhone.replace(/-/g, '')}><Icon name="phone" size={14} /> 전화</a>
        </div>
        <div className="tiny" style={{ marginTop: 10 }}>평일 09:00–18:00 · 평균 응답 3.4시간 · {COMPANY.csPhone}</div>
      </Card>

      {/* 탭 */}
      <div className="segwrap" style={{ marginTop: 14 }}>
        <div className="seg">
          <button className={tab === '문의내역' ? 'on' : ''} onClick={() => setTab('문의내역')}>문의 내역</button>
          <button className={tab === '새문의' ? 'on' : ''} onClick={() => setTab('새문의')}>새 문의</button>
          <button className={tab === 'FAQ' ? 'on' : ''} onClick={() => setTab('FAQ')}>자주 묻는 질문</button>
        </div>
      </div>

      {/* --- 새 문의 --- */}
      {tab === '새문의' && (
        <Card title="새 문의 접수" icon="chat">
          <div className="field">
            <label>문의 유형</label>
            <div className="flex wrap" style={{ gap: 8 }}>
              {TICKET_CATS.map((c) => (
                <button key={c} className={'chipbtn' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="field">
            <label>제목 · 내용</label>
            <textarea className="textarea" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="예) 로비 디퓨저에서 소리가 나고 분사가 안 돼요." />
          </div>
          <div className="callout org" style={{ marginBottom: 14 }}>
            <Icon name="building" size={16} color="var(--org-d)" className="ci" />
            <div><div className="ct">접수 대상: {site.name}</div>
              <div className="cd">전담 매니저 {COMPANY.csManager}님에게 전달되며, 답변은 앱 알림·문자로 안내됩니다.</div></div>
          </div>
          <button className="btn block" onClick={submit} disabled={!title.trim()}><Icon name="send" size={15} /> 문의 접수하기</button>
        </Card>
      )}

      {/* --- 문의 내역 --- */}
      {tab === '문의내역' && (
        <>
          <div className="segwrap" style={{ marginTop: 12 }}>
            <div className="seg">
              {FILTERS.map((f) => <button key={f} className={filter === f ? 'on' : ''} onClick={() => { setFilter(f); setExp(null) }}>{f}</button>)}
            </div>
          </div>
          {rows.map((t) => {
            const open = exp === t.id
            return (
              <div key={t.id} className="ticket">
                <div className="ticket-head" onClick={() => setExp(open ? null : t.id)}>
                  <span className={'zsw'} style={{ width: 38, height: 38, background: 'var(--org-soft)' }}><Icon name="chat" size={17} color="var(--org-d)" /></span>
                  <div className="ticket-t">
                    <b>{t.title}</b>
                    <small>{t.id} · {t.time}</small>
                  </div>
                  <Tag tone={catTone[t.cat]}>{t.cat}</Tag>
                  <Tag tone={ticketStatusTone(t.status)}>{t.status}</Tag>
                </div>
                {open && (
                  <div className="ticket-body">
                    <div className="bubble me">
                      <span className="ava">나</span>
                      <div className="msg">{t.body}<div className="who">담당자 · {t.time} · {t.site}</div></div>
                    </div>
                    {t.reply ? (
                      <div className="bubble">
                        <span className="ava" style={{ background: 'var(--org-soft)', color: 'var(--org-d)' }}>{COMPANY.csManager.slice(0, 1)}</span>
                        <div className="msg">{t.reply}<div className="who">{COMPANY.csManager} 매니저 · 답변완료</div></div>
                      </div>
                    ) : (
                      <div className="callout amber" style={{ marginTop: 14 }}>
                        <Icon name="clock" size={16} color="var(--amber)" className="ci" />
                        <div><div className="ct">{t.status === '미답변' ? '답변 대기 중' : '담당자 확인 중'}</div>
                          <div className="cd">전담 매니저가 확인하는 대로 앱 알림으로 답변드립니다.</div></div>
                      </div>
                    )}
                    {t.cat === '리필/주문' && (
                      <a className="btn ghost sm block" href="#/refill" style={{ marginTop: 12 }}><Icon name="bottle" size={14} /> 리필 주문 화면으로</a>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          {rows.length === 0 && <div className="center muted" style={{ padding: 30, fontSize: 13 }}>해당하는 문의가 없습니다.</div>}
          <button className="btn ghost block" style={{ marginTop: 14 }} onClick={() => setTab('새문의')}><Icon name="plus" size={15} /> 새 문의 접수</button>
        </>
      )}

      {/* --- FAQ --- */}
      {tab === 'FAQ' && (
        <div style={{ marginTop: 4 }}>
          {FAQ.map((f, i) => {
            const open = faqOpen === i
            return (
              <div key={i} className={'faq' + (open ? ' open' : '')}>
                <div className="faq-q" onClick={() => setFaqOpen(open ? null : i)}>
                  <span className="qmk">Q</span>{f.q}<Icon name="down" size={16} />
                </div>
                {open && <div className="faq-a">{f.a}</div>}
              </div>
            )
          })}
          <div className="callout org" style={{ marginTop: 14 }}>
            <Icon name="help" size={16} color="var(--org-d)" className="ci" />
            <div className="grow"><div className="ct">원하는 답을 못 찾으셨나요?</div>
              <div className="cd">전담 매니저에게 바로 문의를 남겨보세요.</div></div>
            <button className="btn sm" onClick={() => setTab('새문의')}>문의</button>
          </div>
        </div>
      )}
    </Shell>
  )
}
