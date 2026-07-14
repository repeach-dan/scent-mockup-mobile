import React from 'react'
import { Icon, Logo } from '../ui.jsx'
import { COMPANY } from '../data.js'

export default function Login() {
  return (
    <div className="login">
      <div className="login-hero">
        <div className="lg">
          <span className="brand-logo" style={{ width: 40, height: 40, borderRadius: 12 }}><Logo size={22} /></span>
          <div><b style={{ fontSize: 16 }}>Acme 향 관리</b><div className="tiny">Scent Management · 고객 포털</div></div>
        </div>
        <h1>우리 공간의 향,<br />한 손에서 관리하세요.</h1>
        <p>매장·사무실의 발향 상태, 이용자 반응, 안전(TVOC)까지 실시간으로 확인하고,
          리필 주문과 고객센터 문의를 앱에서 바로 처리합니다.</p>
        <div className="tags">
          <span className="pill ok"><Icon name="shield" size={13} /> 실시간 안전 감시</span>
          <span className="pill org"><Icon name="star" size={13} /> 이용자 피드백</span>
          <span className="pill ghost"><Icon name="bottle" size={13} /> 리필 자동배송</span>
        </div>
      </div>

      <div className="login-form">
        <div className="lg-m">
          <span className="brand-logo"><Logo size={19} /></span>
          <div><b style={{ fontSize: 15 }}>Acme 향 관리</b><div className="tiny">고객 포털</div></div>
        </div>
        <h2>담당자 로그인</h2>
        <p className="sm">사업장 담당자 계정으로 로그인하세요.</p>

        <div className="field">
          <label>아이디 (회사 이메일)</label>
          <input className="input" defaultValue="hyunwoo.kim@acme.co.kr" />
        </div>
        <div className="field">
          <label>비밀번호</label>
          <input className="input" type="password" defaultValue="acme1234" />
        </div>
        <div className="row">
          <label className="flex"><input type="checkbox" defaultChecked /> 로그인 유지</label>
          <span>비밀번호 찾기</span>
        </div>
        <a className="btn block" href="#/home">로그인</a>
        <div className="center tiny" style={{ marginTop: 18 }}>
          {COMPANY.name} · {COMPANY.plan} 이용 중 · 전담 매니저 {COMPANY.csManager}
        </div>
      </div>
    </div>
  )
}
