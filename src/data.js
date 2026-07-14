/* ============================================================
   고객(업체) 포털 데이터
   - 관리자 콘솔(연구결과-목업)과 동일한 개념 체계를 공유한다.
     · 공간/구역(zone) 모델, 향(scent) 팔레트
     · 피드백 FB-xxxx (vote up/down · power 강해요/적당해요/약해요 · status)
     · 문의 Q-xxxx (유형: 기기 고장/사용법/앱·계정/리필·주문/기타 · status: 미답변/처리중/답변완료)
   - 이 포털은 "우리 회사(Acme)"의 담당자가 보는 화면이다.
     관리자 콘솔의 '전체 업체' 중 Acme 소유 지점만 노출된다.
   ============================================================ */

export const COMPANY = {
  name: 'Acme',
  plan: 'Pro 케어',
  manager: '김현우',
  role: '시설관리팀 대리',
  csManager: '박지운', // 우리 회사 전담 매니저(향 관리사)
  csPhone: '1600-8291',
}

// 향(프로그램)별 색상 — 관리자 콘솔 SCENT_COLORS와 동일 팔레트
export const SCENT_COLORS = {
  '프레시 시트러스': { c: '#7FB93E', bg: '#EEF6E2' },
  '클린 코튼': { c: '#5FA0C8', bg: '#E8F1F7' },
  '우디 앰버': { c: '#C8803A', bg: '#F6ECE1' },
  '그린 허브': { c: '#5B8C51', bg: '#E9F1E7' },
  '아쿠아 블루': { c: '#3FA6C9', bg: '#E4F2F6' },
  '라벤더 우디': { c: '#8A6FBF', bg: '#EFEAF6' },
  '자스민 티': { c: '#C98AB0', bg: '#F6EAF1' },
  '베르가못': { c: '#E0A93C', bg: '#F7EFDD' },
}
export const scentColor = (s) => SCENT_COLORS[s] || { c: '#9AA1AC', bg: '#F1F3F5' }

/* ---------------- 우리 회사 지점(사업장) ---------------- */
export const SITES = [
  {
    id: 'hq',
    name: 'Acme 본사',
    floor: '서울 강남 · S&D빌딩 2층',
    type: '오피스',
    status: '정상', tone: 'green',
    // 요약 지표
    m: {
      output: 42,          // 현재 향 강도(출력) %
      adapt: 12,           // 적응 보상(L2) — 후각 적응 상쇄 강도 % (관리자 콘솔 생체모사 3층 변조와 연동)
      tvoc: 186,           // ppb (권장 < 300)
      air: '좋음',
      temp: '24.3°', humid: '53%',
      level: 68,           // 향료 잔량 %
      refillDate: '8/03',
      sat: 4.6,            // 향 만족도 /5
      fbCount: 328,        // 누적 피드백 수
      saving: 34,          // 향료 절감률 %
      auto: 91,            // AI 자동제어 비율 %
      devOnline: 6, devTotal: 6,
      danger: false,
    },
    months: [
      { m: '2월', v: 22 }, { m: '3월', v: 26 }, { m: '4월', v: 28 },
      { m: '5월', v: 31 }, { m: '6월', v: 33 }, { m: '7월', v: 34 },
    ],
    voc: [120, 140, 130, 160, 150, 175, 165, 180, 170, 186, 178, 190, 182, 186],
    zones: [
      { name: '로비', scent: '프레시 시트러스', level: 68, dev: 2, sat: 4.7 },
      { name: '회의실 A', scent: '클린 코튼', level: 45, dev: 1, sat: 4.2 },
      { name: '업무존', scent: '우디 앰버', level: 58, dev: 2, sat: 4.4 },
      { name: '탕비실', scent: '그린 허브', level: 62, dev: 1, sat: 4.5 },
    ],
    devices: [
      { id: 'AC-HQ-01', zone: '로비', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 72, wifi: '강함', cartridge: '프레시 시트러스' },
      { id: 'AC-HQ-02', zone: '로비', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 64, wifi: '강함', cartridge: '프레시 시트러스' },
      { id: 'AC-HQ-03', zone: '회의실 A', model: 'Diffuser Mini', status: '정상', tone: 'green', level: 45, wifi: '보통', cartridge: '클린 코튼' },
      { id: 'AC-HQ-04', zone: '업무존', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 58, wifi: '강함', cartridge: '우디 앰버' },
      { id: 'AC-HQ-05', zone: '업무존', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 51, wifi: '강함', cartridge: '우디 앰버' },
      { id: 'AC-HQ-06', zone: '탕비실', model: 'Diffuser Mini', status: '정상', tone: 'green', level: 62, wifi: '보통', cartridge: '그린 허브' },
    ],
  },
  {
    id: 'pangyo',
    name: 'Acme 판교오피스',
    floor: '경기 성남 분당 · 판교로',
    type: '오피스',
    status: '리필 필요', tone: 'amber',
    m: {
      output: 38,
      adapt: 9,
      tvoc: 171,
      air: '좋음',
      temp: '23.8°', humid: '49%',
      level: 24,
      refillDate: '7/21',
      sat: 4.5,
      fbCount: 210,
      saving: 29,
      auto: 88,
      devOnline: 3, devTotal: 4,
      danger: false,
    },
    months: [
      { m: '2월', v: 19 }, { m: '3월', v: 22 }, { m: '4월', v: 24 },
      { m: '5월', v: 26 }, { m: '6월', v: 28 }, { m: '7월', v: 29 },
    ],
    voc: [110, 120, 116, 130, 128, 140, 135, 150, 145, 160, 152, 168, 160, 171],
    zones: [
      { name: '로비', scent: '프레시 시트러스', level: 64, dev: 1, sat: 4.6 },
      { name: '업무존', scent: '클린 코튼', level: 52, dev: 2, sat: 4.4 },
      { name: '회의실', scent: '라벤더 우디', level: 22, dev: 1, sat: 4.1 },
    ],
    devices: [
      { id: 'AC-PG-01', zone: '로비', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 64, wifi: '강함', cartridge: '프레시 시트러스' },
      { id: 'AC-PG-02', zone: '업무존', model: 'Diffuser Pro', status: '정상', tone: 'green', level: 52, wifi: '강함', cartridge: '클린 코튼' },
      { id: 'AC-PG-03', zone: '업무존', model: 'Diffuser Mini', status: '정상', tone: 'green', level: 48, wifi: '보통', cartridge: '클린 코튼' },
      { id: 'AC-PG-04', zone: '회의실', model: 'Diffuser Mini', status: '리필 필요', tone: 'amber', level: 22, wifi: '약함', cartridge: '라벤더 우디' },
    ],
  },
]

/* ---------------- 이용자 피드백 (우리 공간에서 수집) ----------------
   관리자 콘솔 '피드백 관리' 받은편지함으로 그대로 연결되는 데이터.
   업체 담당자는 여기서 반응을 보고 '향 조정 요청'을 보낼 수 있다. */
export const FEEDBACK = {
  hq: [
    { id: 'FB-1043', time: '오늘 09:41', zone: '로비', scent: '프레시 시트러스', vote: 'down', power: '강해요',
      text: '오전에 로비 들어오면 향이 확 세게 느껴져요. 조금만 은은했으면 좋겠습니다.', user: '김민수', role: '직원' },
    { id: 'FB-1042', time: '오늘 09:18', zone: '탕비실', scent: '그린 허브', vote: 'up', power: '적당해요',
      text: '커피 마실 때 상큼한 향이 잘 어울려요. 만족합니다 :)', user: '이지은', role: '직원' },
    { id: 'FB-1041', time: '오늘 08:52', zone: '업무존', scent: '우디 앰버', vote: 'up', power: '적당해요',
      text: '집중할 때 은은해서 좋습니다. 지금 세기 유지해주세요.', user: '강태오', role: '직원' },
    { id: 'FB-1039', time: '어제 18:05', zone: '회의실 A', scent: '클린 코튼', vote: 'down', power: '약해요',
      text: '회의실은 향이 거의 안 느껴져요. 환기 때문인지 금방 사라지는 느낌.', user: '박서준', role: '방문객' },
    { id: 'FB-1036', time: '어제 14:22', zone: '로비', scent: '프레시 시트러스', vote: 'up', power: '적당해요',
      text: '리필 후에 향이 훨씬 좋아졌어요. 딱 기분 좋을 정도.', user: '최유진', role: '직원' },
  ],
  pangyo: [
    { id: 'FB-2011', time: '오늘 10:03', zone: '회의실', scent: '라벤더 우디', vote: 'down', power: '약해요',
      text: '회의실 향이 거의 안 나요. 카트리지 확인 부탁드려요.', user: '한지민', role: '직원' },
    { id: 'FB-2009', time: '오늘 09:30', zone: '로비', scent: '프레시 시트러스', vote: 'up', power: '적당해요',
      text: '아침에 들어올 때 상쾌해서 좋습니다.', user: '오세훈', role: '직원' },
    { id: 'FB-2004', time: '어제 15:12', zone: '업무존', scent: '클린 코튼', vote: 'up', power: '적당해요',
      text: '깔끔한 향이라 업무에 방해되지 않아 좋아요.', user: '정우성', role: '방문객' },
  ],
}

/* ---------------- 고객센터 문의(CS) ----------------
   관리자 콘솔 '문의 · QnA' 티켓과 동일한 스키마.
   업체 담당자가 우리 회사 이슈를 접수하고, 전담 매니저 답변을 받는다. */
export const TICKET_CATS = ['기기 고장', '사용법', '리필/주문', '앱/계정', '기타']
export const catTone = { '기기 고장': 'red', '사용법': 'org', '리필/주문': 'green', '앱/계정': 'gray', '기타': 'gray' }

export const TICKETS = {
  hq: [
    { id: 'Q-3312', time: '오늘 10:22', cat: '기기 고장', title: '로비 디퓨저(AC-HQ-01)에서 소리가 나고 분사가 안 돼요',
      status: '미답변', site: 'Acme 본사',
      body: '오늘 아침부터 로비 기기에서 "딸깍" 소리만 나고 향이 안 나옵니다. 카트리지는 얼마 전에 교체했는데도 그래요. 확인 부탁드립니다.',
      reply: null },
    { id: 'Q-3305', time: '어제 14:02', cat: '리필/주문', title: '리필 카트리지 정기배송 주기를 2주로 바꾸고 싶어요',
      status: '처리중', site: 'Acme 본사',
      body: '현재 4주 주기인데, 사용량이 많아 향이 중간에 떨어집니다. 2주 주기로 변경 가능한지, 요금은 어떻게 되는지 문의드립니다.',
      reply: null },
    { id: 'Q-3288', time: '3일 전 09:40', cat: '사용법', title: '피드백에서 이용자가 요청한 향 강도, 우리가 직접 조정할 수 있나요?',
      status: '답변완료', site: 'Acme 본사',
      body: '이용자 피드백에 "강해요"가 많아서요. 담당자가 앱에서 직접 강도를 낮출 수 있는지 궁금합니다.',
      reply: '향 강도는 AI가 재실·습도·후각 적응을 반영해 자동 조절합니다. 담당자님은 "향 조정 요청"을 보내주시면, 안전 범위 내에서 목표 강도를 반영해 드립니다. 특정 구역만 낮추는 것도 가능합니다.' },
  ],
  pangyo: [
    { id: 'Q-3309', time: '오늘 11:15', cat: '기기 고장', title: '회의실 기기(AC-PG-04)가 계속 리필 필요로 떠요',
      status: '처리중', site: 'Acme 판교오피스',
      body: '판교 회의실 기기가 잔량 22%인데 어제부터 계속 리필 필요라고 뜹니다. 방문 교체 가능한 날짜 알려주세요.',
      reply: null },
    { id: 'Q-3290', time: '2일 전 16:30', cat: '리필/주문', title: '판교 지점 카트리지 4개 추가 주문하고 싶습니다',
      status: '답변완료', site: 'Acme 판교오피스',
      body: '판교 회의실·업무존용으로 클린 코튼 2개, 라벤더 우디 2개 추가 주문 부탁드립니다.',
      reply: '주문 접수되었습니다(주문번호 OD-5521). 클린 코튼 2 · 라벤더 우디 2, 총 4개는 7/16(수) 방문 배송·설치 예정입니다. 방문 1시간 전 담당 매니저가 연락드립니다.' },
  ],
}

/* ---------------- FAQ (고객센터) ---------------- */
export const FAQ = [
  { q: '향이 너무 강하거나 약할 때 어떻게 하나요?', cat: '사용법',
    a: '“피드백 · 향 조정” 화면에서 목표 강도를 보내주시면, AI가 안전 범위 내에서 해당 구역의 발향을 재조정합니다. 즉시 반영이 필요하면 고객센터로 문의해 주세요.' },
  { q: '카트리지 리필은 어떻게 신청하나요?', cat: '리필/주문',
    a: '“리필 주문” 화면에서 구역별 잔량을 확인하고 바로 주문할 수 있습니다. 정기배송을 설정하면 잔량이 임계치 이하로 떨어지기 전에 자동으로 배송됩니다.' },
  { q: '기기가 오프라인/리필 필요로 표시돼요.', cat: '기기 고장',
    a: '오프라인이어도 기기는 로컬 안전모드로 발향·감시를 유지합니다. 24시간 이상 지속되면 고객센터로 문의해 주시면 원격 점검 또는 방문 조치를 안내드립니다.' },
  { q: '이용자 피드백은 어디서 볼 수 있나요?', cat: '사용법',
    a: '“피드백” 화면에서 QR을 스캔한 이용자들이 남긴 반응(좋아요/줄여요·강도)을 구역별로 모아 볼 수 있습니다. 부정 반응이 많은 구역은 자동으로 상단에 표시됩니다.' },
  { q: '향 성분·안전 정보는 신뢰할 수 있나요?', cat: '기타',
    a: '모든 향료는 IFRA 기준을 준수하며 전성분·CoA(성적서)가 공개됩니다. TVOC는 실시간으로 안전 상한(권장 300ppb) 대비 감시되며, 초과 시 자동으로 분사가 제한됩니다.' },
]

/* 상태 → 태그 톤 매핑 (공용) */
export const ticketStatusTone = (s) => (s === '미답변' ? 'amber' : s === '처리중' ? 'org' : 'green')
export const fbStatusTone = (v) => (v === 'up' ? 'green' : 'amber')

/* 알림 (상단 종 아이콘) */
export const NOTICES = [
  { id: 1, icon: 'bottle', title: '판교 회의실 향료 잔량 22%', desc: '리필 주문을 권장합니다 · AC-PG-04', time: '방금 전', tone: 'amber', href: '#/store' },
  { id: 2, icon: 'chat', title: '고객센터 답변 도착', desc: 'Q-3290 · 판교 카트리지 추가 주문 안내', time: '2일 전', tone: 'green', href: '#/support' },
  { id: 3, icon: 'star', title: '이번 주 향 만족도 4.6/5', desc: '전주 대비 +0.2 상승', time: '3일 전', tone: 'org', href: '#/report' },
]

/* ============================================================
   향 스토어 — 카탈로그 · 커스텀 제작
   관리자 콘솔의 향 팔레트/프로그램 편집기, 사용자 앱의 전성분 공개와 연동.
   ============================================================ */
export const SCENT_FAMILIES = ['시트러스', '플로럴', '우디', '허브', '아쿠아']

export const CATALOG = [
  { id: 'P01', name: '프레시 시트러스', family: '시트러스', notes: '베르가못 · 레몬 · 그린', desc: '상쾌하고 깨끗한 첫인상. 로비·입구에서 가장 인기.', price: 28000, best: true },
  { id: 'P02', name: '클린 코튼', family: '플로럴', notes: '화이트 머스크 · 코튼 · 라이트 플로럴', desc: '갓 세탁한 듯 포근하고 은은한 향.', price: 28000 },
  { id: 'P03', name: '우디 앰버', family: '우디', notes: '샌달우드 · 앰버 · 시더', desc: '따뜻하고 안정적인 집중 공간용.', price: 31000, best: true },
  { id: 'P04', name: '그린 허브', family: '허브', notes: '로즈마리 · 유칼립투스 · 민트', desc: '탕비실·카페에 어울리는 청량한 허브.', price: 29000 },
  { id: 'P05', name: '아쿠아 블루', family: '아쿠아', notes: '마린 · 오존 · 워터릴리', desc: '시원한 물의 청량감.', price: 30000 },
  { id: 'P06', name: '라벤더 우디', family: '플로럴', notes: '라벤더 · 우디 · 통카', desc: '편안한 휴식 공간에 어울리는 향.', price: 30000 },
  { id: 'P07', name: '자스민 티', family: '플로럴', notes: '자스민 · 그린티 · 시트러스', desc: '우아하고 화사한 향.', price: 32000 },
  { id: 'P08', name: '베르가못', family: '시트러스', notes: '베르가못 · 페티그레인 · 머스크', desc: '세련된 시트러스 우디.', price: 31000, best: true },
]

export const CASE_COLORS = [
  { name: '아이보리', hex: '#EFE9DF' },
  { name: '차콜', hex: '#33373F' },
  { name: '세이지', hex: '#A8B6A2' },
  { name: '테라코타', hex: '#C87A54' },
  { name: '미드나잇', hex: '#2C3550' },
  { name: '더스티 로즈', hex: '#CBA0A0' },
]

export const BASE_TYPES = [
  { id: 'water', name: '워터베이스', sub: '수성', desc: '잔향이 은은하고 넓은 공간 확산에 유리', add: 0 },
  { id: 'oil', name: '오일베이스', sub: '유성', desc: '잔향이 강하고 지속력이 우수', add: 4000 },
]

export const VOLUMES = [
  { ml: 200, base: 24000, label: '200ml', sub: '소형 · 1~2구역' },
  { ml: 500, base: 52000, label: '500ml', sub: '대형 · 다구역' },
]

export const STRENGTHS = ['아주 은은', '은은', '보통', '진함', '아주 진함']

/* ---------------- 전성분 (향 투명성) ----------------
   사용자 앱 '전성분 공개'와 동일 개념 — 배치별 성분·농도(%)·알레르겐 표기.
   IFRA 기준 준수. 향별 대표 알레르겐만 달라지는 예시 데이터. */
const TOP_ALLERGENS = {
  '프레시 시트러스': ['리모넨', '시트랄'],
  '클린 코튼': ['리날룰', '헥실신남알'],
  '우디 앰버': ['쿠마린', '리날룰'],
  '그린 허브': ['리모넨', '제라니올'],
  '아쿠아 블루': ['리날룰', '시트로넬롤'],
  '라벤더 우디': ['리날룰', '쿠마린'],
  '자스민 티': ['벤질아세테이트', '리날룰'],
  '베르가못': ['리모넨', '리날룰'],
}
export function ingredientsFor(scent) {
  const [a1, a2] = TOP_ALLERGENS[scent] || ['리날룰', '리모넨']
  return [
    { name: a1, pct: 0.42, allergen: true },
    { name: a2, pct: 0.16, allergen: true },
    { name: '변성 에탄올', pct: 66.0, allergen: false },
    { name: '정제수', pct: 22.35, allergen: false },
    { name: '향료 베이스', pct: 10.98, allergen: false },
    { name: '안정화제', pct: 0.09, allergen: false },
  ]
}

/* 최근 주문 내역 (마이페이지 · 스토어) */
export const ORDERS = [
  { id: 'OD-5521', date: '2026.07.09', kind: '카탈로그', item: '클린 코튼 2 · 라벤더 우디 2', qty: 4, price: 116000, status: '배송완료', site: 'Acme 판교오피스' },
  { id: 'OD-5498', date: '2026.06.24', kind: '커스텀', item: '커스텀 · 프레시 시트러스(농도 14%)', qty: 2, price: 62000, status: '배송완료', site: 'Acme 본사' },
  { id: 'OD-5470', date: '2026.06.02', kind: '빠른 리필', item: '우디 앰버 3', qty: 3, price: 93000, status: '배송완료', site: 'Acme 본사' },
]
export const orderStatusTone = (s) => (s === '배송완료' ? 'green' : s === '배송중' ? 'org' : 'amber')
