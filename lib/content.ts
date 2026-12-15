export const profile = {
  name: "안정민",
  romanName: "An Jeongmin",
  headline: "Software Developer",
  role: "브라우저에서 실시간 상태를 처리하는 개발자",
  email: "jeongmin0212@g.shingu.ac.kr",
  github: "https://github.com/AJMini0212",
  live: "https://mokjikimi.vercel.app",
  keywords: ["TypeScript", "Next.js", "Flutter", "FastAPI", "Firestore", "SQLite"],
};

export const nav = [
  { href: "/#intro", label: "소개" },
  { href: "/#projects", label: "프로젝트" },
  { href: "/engineering", label: "기술 판단" },
  { href: "/#skills", label: "기술" },
  { href: "/#contact", label: "연락처" },
];

export const projects = [
  {
    slug: "mokjikimi",
    name: "목지키미",
    summary: "같이 공부하는 사람들의 뽀모도로와 거북목 알림",
    problem: "노트북 카메라로 자세를 판정하고, 그 결과를 상대 화면과 방 기록에 어떻게 남길 것인가.",
    team: "힘들조",
    period: "2026 캡스톤",
    role: "자세 인식, 얼굴 필터, 스냅샷",
    href: "/projects/mokjikimi",
    repo: "https://github.com/AJMini0212/mokjikimi",
    stack: ["Next.js", "TypeScript", "MediaPipe", "WebRTC", "Firestore"],
    did: "거북목 판정, Canvas 필터, 스냅샷을 맡았습니다. 스터디룸 화면과 공동 타이머는 박진규가, Firebase 연동은 김재호가 맡았습니다.",
    result: "배포 사이트에서 자세 필터, 스냅샷, 공동 타이머, 방 입장이 동작합니다. 영상은 서버에 올리지 않고 브라우저끼리 전달합니다.",
    compose: [
      { path: "app", note: "로비, 스터디룸, 대시보드" },
      { path: "hooks", note: "자세 판정, 캠과 마이크 연결" },
      { path: "lib", note: "필터, 공동 타이머, WebRTC" },
      { path: "app/api", note: "TURN 발급, 방 나가기, 방 청소" },
    ],
  },
  {
    slug: "weather-style",
    name: "Weather Style",
    summary: "오늘 날씨에 맞춰 옷장과 상품으로 코디를 제안하는 앱",
    problem: "날씨 API와 추천 모델이 실패해도 화면이 비지 않게, 그리고 끊긴 쇼핑 API를 다른 공급원으로 바꾸려면?",
    team: "개인 프로젝트",
    period: "Flutter · FastAPI",
    role: "앱 화면과 API 서버",
    href: "/projects/weather-style",
    repo: "https://github.com/AJMini0212/weather-outfit-app",
    server: "https://github.com/AJMini0212/weather-outfit-app/blob/main/WeatherStyle/main.py",
    stack: ["Flutter", "FastAPI", "SQLite", "JWT", "Gemini"],
    did: "Flutter 화면과 FastAPI의 인증, 옷장, 추천, 상품 검색을 한 세트로 구성했습니다.",
    result: "이 PC의 서버에서 날씨 추천, 옷장 업로드, 상품 이미지 검색이 동작합니다. 현재 상품 공급원에는 가격이 없어 결제로 이어지지 않습니다.",
    compose: [
      { path: "lib/main.dart", note: "홈, 날씨, 검색, 장바구니, 마이" },
      { path: "main.py", note: "인증, 옷장, 추천, 상품 검색" },
      { path: "weatherstyle.db", note: "사용자와 옷장 목록" },
      { path: "uploads", note: "옷 사진과 착장 미리보기" },
    ],
  },
];

export const project = projects[0];

export type Essay = {
  slug: string;
  title: string;
  question: string;
  paragraphs: string[];
  related: { href: string; label: string };
};

export const essays: Essay[] = [
  {
    slug: "filter-and-video",
    title: "필터를 영상 위에 따로 그리는 이유",
    question: "보낸 사람 탭이 가려져도 상대 화면의 필터가 멈추지 않게 하려면?",
    related: { href: "/projects/mokjikimi", label: "목지키미 Case Study로 돌아가기" },
    paragraphs: [
      "처음 떠올린 방법은 필터가 그려진 캔버스를 캡처해 그 영상을 보내는 것이다. 보낸 사람 탭이 뒤로 가면 브라우저가 캔버스 갱신을 멈춘다. 상대에게는 정지 화면이 간다.",
      "그래서 카메라 원본 트랙과 필터 정보를 나눴다. 연결을 만드는 쪽이 offer 전에 face라는 비신뢰 데이터 채널을 연다. 코와 귀 좌표, 선택한 필터를 초당 약 열 번 보낸다. 좌표가 하나 빠져도 다음 값이 곧 오므로 재전송은 하지 않는다.",
      "보는 브라우저는 원격 영상 위에 캔버스를 올리고, 보낸 사람과 같은 drawFilter로 그린다. 좌표는 0에서 1 사이라 타일 크기가 달라도 같은 자리에 붙는다. 카메라와 마이크를 켜고 끄는 일은 연결을 다시 맺지 않고 replaceTrack만 사용한다.",
      "필터와 영상의 프레임이 항상 같지는 않다. 탭이 가려져도 원본 영상의 전송 방식은 유지되고, 필터 종류를 바꿔도 영상 협상을 다시 하지 않는다.",
    ],
  },
  {
    slug: "shared-timer",
    title: "타이머를 매초 저장하지 않은 이유",
    question: "여러 브라우저가 같은 뽀모도로를 보면서 구간 전환이 한 번만 일어나게 하려면?",
    related: { href: "/projects/mokjikimi", label: "목지키미 Case Study로 돌아가기" },
    paragraphs: [
      "남은 초를 매초 Firestore에 쓰면 읽기와 쓰기 비용이 늘고, 두 브라우저가 동시에 0초를 보고 다음 구간을 두 번 저장할 수 있다. 한 사람의 화면만 타이머를 돌리면, 그 사람이 방을 떠날 때 모두의 시간이 멈춘다.",
      "방 문서에는 모드, 재생 여부, startedAt, 그 시각의 remainingMs, version만 둔다. 각 브라우저는 서버 시각과 자신의 시계 차이를 보정한 뒤 남은 시간을 로컬에서 계산한다. 일시정지는 그 순간 남은 시간을 remainingMs에 넣고 startedAt을 비운다.",
      "구간이 끝나면 트랜잭션 안에서 현재 version을 확인한다. 이미 올라갔으면 다른 참가자가 먼저 넘긴 것으로 보고 다시 쓰지 않는다. 보안 규칙도 참가자가 방 문서에서 바꿀 수 있는 필드를 timer로 제한한다.",
      "집중과 휴식 길이는 방을 만들 때 1분에서 180분 사이 정수로 받아 초로 저장한다. 만든 뒤 방 안에서 길이를 바꾸는 기능은 아직 없다.",
    ],
  },
  {
    slug: "room-lifecycle",
    title: "새로고침과 방 삭제를 분리한 이유",
    question: "혼자 쓰는 사용자의 새로고침이 방 코드를 지우지 않게 하려면?",
    related: { href: "/projects/mokjikimi", label: "목지키미 Case Study로 돌아가기" },
    paragraphs: [
      "마지막 참가자가 나가면 방을 지울 수 있다. 그런데 페이지를 닫는 순간을 퇴장으로 처리하면, 혼자 공부하던 사용자가 새로고침하는 사이에 방 코드가 사라진다.",
      "삭제는 방 나가기 버튼만 호출한다. leave API는 본인 멤버 문서를 지운 다음, 다른 온라인 멤버가 없을 때만 방과 하위 문서를 재귀 삭제한다. 새로고침과 탭 닫기에서는 이 API를 호출하지 않는다.",
      "버튼을 누르지 않고 떠난 방은 lastSeen이 멈춘다. Vercel Cron이 하루 한 번, 한국 시간 새벽 3시에 마지막 활동 후 30분이 지난 방을 지운다. Cron 경로는 CRON_SECRET이 맞을 때만 동작한다.",
      "조건은 30분이지만 검사 주기가 하루 한 번이라 빈 방이 다음 새벽까지 남을 수 있다. 새로고침 즉시 삭제로 되돌리는 대신, 검사 주기를 줄이는 쪽이 맞다.",
    ],
  },
  {
    slug: "external-api-fallback",
    title: "외부 API가 끊겨도 추천이 나오게 한 이유",
    question: "Gemini와 네이버 쇼핑이 실패해도 Weather Style 화면을 비우지 않으려면?",
    related: { href: "/projects/weather-style", label: "Weather Style Case Study로 돌아가기" },
    paragraphs: [
      "추천 문장은 Gemini에 날씨, 프로필, 옷장 목록을 넘겨 만든다. 호출은 최대 세 번 다시 시도하고, 키가 없거나 할당량이 떨어지면 기온 구간과 비·눈·바람·습도로 고르는 규칙 추천을 반환한다. 모델이 죽어도 홈의 코디 카드는 남는다.",
      "상품은 한 쇼핑몰에 고정하지 않았다. 공급원마다 검색 함수를 두고 환경 변수로 활성 공급원을 고른다. 네이버 쇼핑 검색은 2026년 7월 31일에 종료되어 호출하면 예외를 낸다. 지금 기본 공급원은 같은 키로 아직 동작하는 네이버 이미지 검색이다.",
      "이미지 검색 결과에는 가격과 구매 링크가 없다. 그래서 상품에 purchasable을 false로 내려 주고, 장바구니를 실제 결제로 쓰지 않는다. 가격이 필요하면 11번가 어댑터를 추가하고 엔드포인트는 그대로 둔다.",
      "근처 매장은 지역 검색이 한 번에 다섯 건이라, 의류 키워드 여러 개를 병렬로 호출한 뒤 이름과 주소로 중복을 제거한다. 날씨 API의 영문 도시명은 한글 지명으로 바꾼 다음 검색한다.",
    ],
  },
];

export const skills = [
  {
    name: "Next.js",
    summary: "로비, 스터디룸, 대시보드와 서버 API를 한 프로젝트에 두었습니다.",
    points: ["방 만들기 화면과 스터디룸", "TURN 발급, 방 나가기, 방 청소"],
  },
  {
    name: "MediaPipe",
    summary: "브라우저에서 코와 귀 위치로 거북목을 판정합니다.",
    points: ["사용자마다 맞춘 기준 자세와의 차이로 판정", "절대 각도는 쓰지 않음"],
  },
  {
    name: "Canvas",
    summary: "이미지 파일 없이 같은 함수로 얼굴 필터와 스냅샷을 그립니다.",
    points: ["필터는 영상 위에 따로 그리고, 보는 쪽이 같은 함수로 그림", "스냅샷은 JPEG만 방에 남김"],
  },
  {
    name: "WebRTC",
    summary: "캠과 마이크를 브라우저끼리 직접 연결합니다.",
    points: ["다른 망이면 서버가 TURN 계정을 발급", "인원이 늘면 보내는 화질을 낮춤"],
  },
  {
    name: "Firestore",
    summary: "방, 채팅, 타이머, 스냅샷, 하루 통계를 문서로 둡니다.",
    points: ["타이머는 남은 초를 매초 쓰지 않음", "보안 규칙이 누가 무엇을 쓸지 정함"],
  },
  {
    name: "Flutter",
    summary: "Weather Style의 홈, 날씨, 검색, 옷장, 마이페이지를 만들었습니다.",
    points: ["웹 빌드는 FastAPI가 함께 제공", "에뮬레이터는 10.0.2.2로 서버에 연결"],
  },
  {
    name: "FastAPI",
    summary: "인증, 옷장, 추천, 상품 검색을 한 프로세스에서 제공합니다.",
    points: ["비밀번호는 bcrypt, 로그인은 JWT", "Gemini가 실패하면 기온 규칙으로 대체"],
  },
  {
    name: "SQLite",
    summary: "Weather Style의 사용자와 옷장 목록을 로컬 파일에 둡니다.",
    points: ["옷 사진은 행이 아니라 디스크 경로", "예전 Cloud SQL 구성은 지금은 쓰지 않음"],
  },
];

export const stack = [
  {
    group: "목지키미 · 언어와 화면",
    name: "TypeScript, Next.js, React",
    where: "로비, 스터디룸, 대시보드, Route Handler",
    why: "브라우저 기능과 서버만 해야 하는 API를 한 프로젝트에 두려고 골랐다.",
  },
  {
    group: "목지키미 · 자세",
    name: "MediaPipe Pose, Canvas",
    where: "거북목 판정, 얼굴 필터, 스냅샷",
    why: "브라우저에서 코와 귀 위치를 읽고, 이미지 파일 없이 같은 함수로 필터를 그리려고 썼다.",
  },
  {
    group: "목지키미 · 데이터",
    name: "Cloud Firestore, Firebase Anonymous Auth",
    where: "방, 채팅, 신호, 스냅샷, 일일 통계",
    why: "별도 결제 플랜 없이 실시간 문서와 익명 로그인을 쓰려고 골랐다. 관계형 DB는 쓰지 않는다.",
  },
  {
    group: "목지키미 · 미디어",
    name: "WebRTC, Cloudflare TURN",
    where: "캠, 마이크, 다른 망 사이의 연결",
    why: "미디어 서버 없이 브라우저끼리 영상을 보내고, 직접 경로가 없을 때만 릴레이하려고 붙였다.",
  },
  {
    group: "목지키미 · 배포",
    name: "Vercel, GitHub",
    where: "운영 사이트, 방 청소 Cron",
    why: "main 브랜치를 올리면 HTTPS로 배포되고, 서버를 직접 두지 않아도 Cron을 돌릴 수 있다.",
  },
  {
    group: "Weather Style · 앱",
    name: "Flutter, Dart",
    where: "홈, 날씨, 검색, 옷장, 장바구니, 마이페이지",
    why: "같은 UI를 모바일과 웹에서 쓰려고 골랐다. 웹 빌드는 FastAPI가 함께 서빙한다.",
  },
  {
    group: "Weather Style · 서버",
    name: "FastAPI, SQLite, JWT",
    where: "인증, 옷장, 추천, 상품 검색, 착장 미리보기",
    why: "한 프로세스에서 API와 파일을 다루려고 골랐다. 비밀번호는 bcrypt로 해시하고, 예전에 쓰던 Cloud SQL은 지금은 쓰지 않는다.",
  },
  {
    group: "Weather Style · 외부 API",
    name: "OpenWeatherMap, Gemini, 네이버 검색",
    where: "날씨, 코디 문장, 상품 이미지, 근처 매장",
    why: "추천 문장은 Gemini가 실패하면 기온 규칙으로 대체한다. 네이버 쇼핑 검색은 종료되어 이미지 검색 공급원으로 바꿔 두었다.",
  },
];
