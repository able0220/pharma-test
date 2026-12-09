// ════════════════════════════════════════════════════════════
//  에이블 제약 연구 · 내용 파일
//  카드 설명, 수집 미션(환자 방 8개), 설계 문제 7개, 점수 규칙을 모두 여기서 고칩니다.
// ════════════════════════════════════════════════════════════

export const SCORE = { req: 2, bonus: 1, wrong: -1 }; // 정답 카드 / 보너스 카드 / 틀린 카드
export const WRONG_LOCK = 10;                         // 수집 미션에서 틀리면 다시 답하기까지 기다리는 시간(초)

// 작용기 카드 8장 (이미지: img/card-<id>.jpg)
export const CARDS = [
  { id: 'OH',    code: '+OH',    name: '극성 증가',     effect: '위 보호·자극 감소',   desc: '약이 물과 잘 섞여 위 점막에 부드럽게 닿게 함', tip: '약이 위에 세게 떨어지지 않고 미끄러지듯 내려가게' },
  { id: 'COOH',  code: '–COOH',  name: '산성 제거',     effect: '위 출혈 감소',        desc: '약의 산성을 줄여 위산과 충돌하지 않게 함',       tip: '위 속 산이랑 싸우지 않게 중성화' },
  { id: 'Ac',    code: '+Ac',    name: '안정화',        effect: '약효 지속시간 증가',   desc: '간에서 약이 너무 빨리 분해되지 않게 조절',       tip: '약을 너무 빨리 없애 버리지 않게 브레이크' },
  { id: 'SR',    code: '+SR',    name: '혈중농도 안정', effect: '배출시간 지연',        desc: '약이 한 번에 확 나오지 않고 천천히 일정하게',     tip: '약을 천천히 나눠서 공급' },
  { id: 'R',     code: '+R',     name: '지용성 증가',   effect: '소염 효과 증가',       desc: '기름과 잘 섞여 염증 깊은 곳까지 스며듦',         tip: '겉 말고 속까지 파고드는 약' },
  { id: 'NH',    code: '+NH',    name: '중추작용 강화', effect: '통증·체온 조절',       desc: '통증·체온을 조절하는 뇌까지 도달',               tip: '통증 스위치를 끄러 뇌까지 가는 약' },
  { id: 'Block', code: '+Block', name: '장용 코팅',     effect: '약 손실 방지',         desc: '위에서 녹지 않고 장에 도착해서 녹는 코팅',       tip: '위는 패스, 장에서 시작' },
  { id: 'Safe',  code: '+Safe',  name: '독성 완화',     effect: '독성 대사산물 감소',   desc: '대사산물이 쌓이지 않고 잘 배출되게 설계',         tip: '몸에 쓰레기 안 남기고 버리기' },
];
export const C = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export const cardImg = (id) => `img/card-${id}.jpg`;

// ── 1단계: 카드 수집 미션 (환자 방 8개) ──
// 힌트를 눌러 단서를 모으고, 이 환자에게 필요한 작용기를 고르면 그 카드를 얻습니다.
export const MISSIONS = [
  { id: 'm1', card: 'OH', room: '1번 진료실', icon: '🧑‍🎓', who: '고3 수험생 지우',
    say: '시험 전에 아침을 못 먹고 약부터 먹었더니 속이 쓰리고 따가워요.',
    hints: [
      { icon: '💧', label: '물컵', text: '물과 잘 섞이는 약은 위벽에 부드럽게 퍼져요.' },
      { icon: '🍞', label: '빈 도시락', text: '공복에는 약이 위 점막에 직접 닿아 자극이 커요.' },
      { icon: '🛝', label: '미끄럼틀', text: '약이 세게 떨어지지 않고 미끄러지듯 내려가면 좋겠어요.' },
    ] },
  { id: 'm2', card: 'COOH', room: '2번 진료실', icon: '🧑‍🔧', who: '허리 아픈 택배기사 민수',
    say: '진통제를 자주 먹었더니 위가 쓰리고, 검사에서 위에 피가 났대요.',
    hints: [
      { icon: '🍋', label: '레몬', text: '이 진통제는 그 자체로 시큼한 산성이에요.' },
      { icon: '🔥', label: '불꽃', text: '산성 약과 위산이 만나면 점막이 상처를 입어요.' },
      { icon: '⚖️', label: '저울', text: '산성을 덜어 내 중성에 가깝게 만들면 충돌이 줄어요.' },
    ] },
  { id: 'm3', card: 'Ac', room: '3번 진료실', icon: '👩‍💼', who: '야근하는 회사원 소연',
    say: '감기약을 먹으면 1시간 만에 효과가 끝나서 금방 다시 아파요.',
    hints: [
      { icon: '🏭', label: '공장', text: '간은 약을 분해해 없애는 해독 공장이에요.' },
      { icon: '⏱️', label: '스톱워치', text: '이 환자는 약이 너무 빨리 분해돼 버려요.' },
      { icon: '🛑', label: '브레이크', text: '분해 속도에 브레이크를 걸면 약효가 오래 가요.' },
    ] },
  { id: 'm4', card: 'SR', room: '4번 진료실', icon: '👵', who: '78세 할머니',
    say: '약 먹자마자 어지럽고 졸리다가, 조금 지나면 언제 먹었냐는 듯 다시 아파요.',
    hints: [
      { icon: '📈', label: '그래프', text: '약 농도가 확 올랐다가 확 떨어지고 있어요.' },
      { icon: '🐢', label: '거북이', text: '천천히, 일정하게 나오는 게 중요해요.' },
      { icon: '🩸', label: '혈관', text: '어르신·어린이는 혈액순환이 일반 성인과 달라요.' },
    ] },
  { id: 'm5', card: 'R', room: '5번 진료실', icon: '🏃', who: '축구부 주장 태현',
    say: '경기 중에 부딪힌 무릎이 퉁퉁 붓고, 멍이 일주일째 안 빠져요.',
    hints: [
      { icon: '🧈', label: '버터', text: '기름은 피부 속 깊은 곳까지 스며들어요.' },
      { icon: '🦴', label: '관절', text: '염증은 피부 겉이 아니라 조직 안쪽에 있어요.' },
      { icon: '💦', label: '물방울', text: '물 같은 약은 겉에서 멈춰 버려요.' },
    ] },
  { id: 'm6', card: 'NH', room: '6번 진료실', icon: '🧑‍🏫', who: '기말고사 기간 선생님',
    say: '스트레스 때문인지 머리가 지끈거리고 열이 나는 느낌이에요.',
    hints: [
      { icon: '🧠', label: '뇌', text: '통증과 체온을 조절하는 스위치는 뇌에 있어요.' },
      { icon: '🌡️', label: '체온계', text: '원인이 뇌에 있으면 중추, 몸에 있으면 말초예요.' },
      { icon: '🚀', label: '로켓', text: '약이 뇌까지 도달해야 스위치를 끌 수 있어요.' },
    ] },
  { id: 'm7', card: 'Block', room: '7번 진료실', icon: '👨‍🍳', who: '위가 약한 요리사 준호',
    say: '손목이 아파서 진통제를 먹어야 하는데, 위가 약해서 먹기가 무서워요.',
    hints: [
      { icon: '🧥', label: '비옷', text: '위산을 맞아도 녹지 않는 옷을 입히면 어떨까요?' },
      { icon: '🚪', label: '문', text: '위는 그냥 지나가고, 장에 도착해서야 문이 열려요.' },
      { icon: '💊', label: '알약', text: '위산에 약한 약도 이 방법이면 안전하게 장까지 가요.' },
    ] },
  { id: 'm8', card: 'Safe', room: '8번 진료실', icon: '👨‍🦳', who: '약을 오래 먹은 55세 아저씨',
    say: '약을 몇 달째 먹었더니 늘 피곤하고, 병원에서 간 수치가 높대요.',
    hints: [
      { icon: '🗑️', label: '쓰레기통', text: '간이 약을 분해하고 남은 찌꺼기가 몸에 쌓이고 있어요.' },
      { icon: '🚽', label: '화장실', text: '찌꺼기를 소변·대변으로 잘 내보내야 해요.' },
      { icon: '📅', label: '달력', text: '오래 먹어도 괜찮도록 독성을 줄여야 해요.' },
    ] },
];

// ── 2단계: 제약 설계 문제 ──
// req: 꼭 필요한 카드 / bonus: 있으면 효과가 강화되는 카드 / oneOf: 둘 중 하나만 인정되는 보너스
export const CASES = [
  { title: '5세 남아', symptom: '39.5℃ 고열', note: '위장이 약함', img: 'img/case1.jpg',
    req: ['NH', 'OH', 'SR'], bonus: ['Safe'], oneOf: [],
    keys: ['해열 특화', '위 안전', '혈중 농도 안정'], extra: '염증성(감기·독감·세균) 고열이 아닌 비염증성 고열',
    drugs: ['타이레놀 키즈(아세트아미노펜)', '챔프, 부루펜 시럽(저용량)'] },
  { title: '초등학생', symptom: '감기 후 두통', note: '염증은 없음', img: 'img/case2.jpg',
    req: ['NH', 'OH'], bonus: [], oneOf: [['Ac', 'SR']],
    keys: ['통증·해열 중심', '소염은 굳이 필요 없음', '안전성 중요'], extra: '두통은 염증이 아님',
    drugs: ['타이레놀', '게보린(아세트아미노펜 계열)'] },
  { title: '20대 남성', symptom: '발목 삠', note: '붓고 열감 있음', img: 'img/case3.jpg',
    req: ['R'], bonus: ['Ac', 'Block'], oneOf: [],
    keys: ['염증 억제', '조직 깊숙이 도달', '식후 복용 가능'], extra: '염증은 조직 안쪽에 있어 기름 성질이 있어야 안까지 들어감',
    drugs: ['부루펜, 애드빌(이부프로펜)', '아루펜, 낙센(소염진통제 계열)'] },
  { title: '20대 여성', symptom: '심한 생리통', note: '위염 이력 있음', img: 'img/case4.jpg',
    req: ['COOH', 'OH', 'Block'], bonus: ['SR'], oneOf: [],
    keys: ['진통 필요', '위 보호', '가능하면 출혈 위험 낮춤'], extra: '생리통약은 대부분 NSAIDs 계열로 위를 같이 자극해 산성 제거가 필요',
    drugs: ['아세트아미노펜 계열', '아스피린 장용정', '낙센 장용정'] },
  { title: '성인', symptom: '두통 잦음', note: '하루에 여러 번 먹기 귀찮음', img: 'img/case5.jpg',
    req: ['NH', 'Ac', 'SR'], bonus: [], oneOf: [],
    keys: ['해열·진통', '지속 시간', '혈중 농도 안정'], extra: '',
    drugs: ['타이레놀 ER(8시간)', '이지엔6 타임'] },
  { title: '70대', symptom: '관절염, 매일 약 복용', note: '간 수치 경계', img: 'img/case6.jpg',
    req: ['Safe', 'R', 'SR'], bonus: ['Ac'], oneOf: [],
    keys: ['독성 최소화', '소염 필요', '혈중 농도 안정', '장기 복용'], extra: '',
    drugs: ['아트로신, 아트로다', '세레콕시브 계열(위·출혈 부담 상대적으로 감소)'] },
  { title: '65세', symptom: '진통 필요', note: '위궤양 병력', img: 'img/case7.jpg',
    req: ['Block', 'OH', 'COOH', 'NH'], bonus: [], oneOf: [],
    keys: ['위 보호 최우선', '자극 최소화', '진통 위주'], extra: '',
    drugs: ['타이레놀', '장용 진통제'] },
];

// ════════════════════════════════════════════════════════════
//  채점 (점수 규칙만 바꿀 거라면 위의 SCORE만 고치면 됩니다)
// ════════════════════════════════════════════════════════════
export function grade(cs, picked = []) {
  const marks = {}; let score = 0;
  const used = new Set();
  for (const id of picked) {
    if (cs.req.includes(id)) { marks[id] = 'req'; score += SCORE.req; }
    else if (cs.bonus.includes(id)) { marks[id] = 'bonus'; score += SCORE.bonus; }
    else {
      const g = cs.oneOf.findIndex((grp) => grp.includes(id));
      if (g >= 0 && !used.has(g)) { used.add(g); marks[id] = 'bonus'; score += SCORE.bonus; }
      else if (g >= 0) marks[id] = 'extra';           // 둘 중 하나만 인정 → 두 번째는 0점
      else { marks[id] = 'wrong'; score += SCORE.wrong; }
    }
  }
  const missing = cs.req.filter((id) => !picked.includes(id));
  return { score, marks, missing, perfect: missing.length === 0 && !Object.values(marks).includes('wrong') };
}
export const maxScore = (cs) => cs.req.length * SCORE.req + (cs.bonus.length + cs.oneOf.length) * SCORE.bonus;

export const arr = (x) => (Array.isArray(x) ? x.filter((v) => v != null) : x && typeof x === 'object' ? Object.values(x) : []);

// 팀별 누적 점수 (공개된 문제만)
export function totals(S) {
  const n = S.config.teams, out = {};
  for (let i = 1; i <= n; i++) out['t' + i] = { k: 't' + i, score: 0, perfect: 0, cards: Object.keys((S.cards || {})['t' + i] || {}).length };
  CASES.forEach((cs, qi) => {
    if (!(S.revealed || {})['q' + qi]) return;
    const sub = (S.subs || {})['q' + qi] || {};
    for (const k of Object.keys(out)) {
      const g = grade(cs, arr(sub[k] && sub[k].cards));
      out[k].score += g.score; if (g.perfect) out[k].perfect++;
    }
  });
  return Object.values(out).sort((a, b) => b.score - a.score || b.perfect - a.perfect || b.cards - a.cards);
}
