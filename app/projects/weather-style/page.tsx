import type { Metadata } from "next";
import Link from "next/link";
import { CaseShots } from "@/components/CaseShots";
import { ProjectDemo } from "@/components/ProjectDemo";
import { ProjectLead } from "@/components/ProjectLead";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "Weather Style" };

const weather = projects.find((item) => item.slug === "weather-style")!;

const issues = [
  {
    symptom: "에뮬레이터에서 API가 연결되지 않음",
    cause: "안드로이드의 localhost는 에뮬레이터 자신",
    decision: "에뮬레이터는 10.0.2.2, 그 외 로컬은 127.0.0.1",
    check: "다른 주소는 API_BASE_URL로 빌드 때 넘김",
  },
  {
    symptom: "터널로 연 웹이 다시 내 PC를 호출함",
    cause: "웹 빌드에 127.0.0.1이 박혀 있음",
    decision: "localhost가 아니면 접속한 origin을 API 주소로 사용",
    check: "FastAPI가 웹 빌드와 API를 같이 서빙",
  },
  {
    symptom: "Gemini 할당량이 떨어지면 홈이 빔",
    cause: "추천 문장을 모델 응답에만 의존",
    decision: "최대 세 번 재시도 후 기온·날씨 규칙으로 대체",
    check: "키가 없어도 규칙 추천이 반환됨",
  },
  {
    symptom: "상품 검색이 예외를 냄",
    cause: "네이버 쇼핑 검색이 2026-07-31에 종료됨",
    decision: "공급원을 네이버 이미지 검색으로 전환",
    check: "가격이 없으면 purchasable을 false로 표시",
  },
];

export default function WeatherStylePage() {
  return (
    <div className="wrap">
      <p className="kicker">개발 내용 · {weather.team}</p>
      <h1>{weather.name}</h1>
      <p className="lede">{weather.summary}</p>
      <div className="row">
        <a className="btn" href={weather.repo}>저장소</a>
        <a className="btn-ghost" href={weather.server}>서버 코드</a>
        <Link className="btn-ghost" href="/engineering/external-api-fallback">API 대체 판단</Link>
      </div>
      <ProjectDemo project={weather} />
      <ProjectLead project={weather} />

      <section className="section steps">
        <article className="step">
          <em>01</em>
          <div>
            <h3>개요</h3>
            <p>현재 위치의 날씨를 읽고, 사용자 옷장과 외부 상품으로 오늘 입을 옷을 제안합니다. 앱은 Flutter이고 서버는 FastAPI입니다. 탭은 홈, 날씨, 검색, 장바구니, 마이페이지입니다.</p>
            <CaseShots layout="phone" shots={[{ src: "/weather-home.png", alt: "Weather Style 홈. 날씨 카드, 추천 옷을 입은 착장 미리보기, 상품 카드, 다섯 탭이 보인다.", caption: "이 PC에서 연 홈. 날씨, 추천 코디, 상품이 한 화면에 있고 아래 다섯 탭으로 이동한다." }]} />
          </div>
        </article>
        <article className="step">
          <em>02</em>
          <div>
            <h3>맡은 일</h3>
            <p>팀 분담 문서가 없는 개인 프로젝트입니다. Flutter 화면과 FastAPI 서버를 한 세트로 구성했습니다. 화면 토큰은 프로토타입의 색과 간격을 앱 상수로 옮겼고, 추천·인증·옷장·상품 검색은 서버 라우트에 두었습니다.</p>
          </div>
        </article>
        <article className="step">
          <em>03</em>
          <div>
            <h3>구조</h3>
            <div className="flow-grid" style={{ marginTop: 12 }}>
              <article className="flow">
                <strong>앱</strong>
                <p>Flutter. 날씨 카드, 옷장 업로드, 검색, 착장 미리보기. 토큰은 shared_preferences.</p>
              </article>
              <article className="flow">
                <strong>서버</strong>
                <p>FastAPI 한 프로세스. API와 업로드 파일, Flutter 웹 빌드를 같이 제공합니다.</p>
              </article>
              <article className="flow">
                <strong>외부</strong>
                <p>OpenWeatherMap, Gemini, 네이버 검색. 키는 서버 .env에만 있습니다.</p>
              </article>
            </div>
            <p style={{ marginTop: 12 }}>예전에 Cloud Run과 Cloud SQL로 올려 둔 구성은 중단했습니다. 지금 동작하는 서버는 이 PC의 SQLite와 로컬 uploads이고, 바깥에서는 Tailscale Funnel이나 임시 터널로 엽니다. 상시 클라우드 배포는 아닙니다.</p>
          </div>
        </article>
        <article className="step">
          <em>04</em>
          <div>
            <h3>데이터</h3>
            <p>현재 데이터베이스는 SQLite 파일 weatherstyle.db입니다. 옷 사진은 행에 넣지 않고 디스크 경로만 저장합니다.</p>
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr><th>테이블</th><th>관계</th><th>이렇게 나눈 이유</th></tr>
                </thead>
                <tbody>
                  <tr><td>users</td><td>사용자 1명</td><td>이메일, bcrypt 해시, 나이, 스타일, 성별. 성별 컬럼은 기존 파일에 ALTER로 추가했습니다.</td></tr>
                  <tr><td>closet_items</td><td>사용자 1 : 옷 N</td><td>카테고리, 색, 스타일, 계절, 설명, 이미지 상대 경로.</td></tr>
                  <tr><td>prompt_templates</td><td>추천 문장 틀</td><td>활성 템플릿만 추천에 쓰고, 관리 토큰이 있을 때만 수정합니다.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>
        <article className="step">
          <em>05</em>
          <div>
            <h3>서버 경로</h3>
            <p>앱이 쓰는 경로는 인증, 옷장, 추천, 상품, 미리보기로 나뉩니다. 관리자 프롬프트 수정은 X-Admin-Token이 설정된 경우에만 열립니다.</p>
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr><th>경로</th><th>하는 일</th><th>거절·대체</th></tr>
                </thead>
                <tbody>
                  <tr><td>/auth/*</td><td>가입, 로그인, 프로필, 비밀번호, 탈퇴</td><td>JWT가 아니면 본인 정보를 주지 않습니다.</td></tr>
                  <tr><td>/closet/*</td><td>옷 사진 업로드, 목록, 수정, 삭제</td><td>이미지 경로는 uploads/closet 밖으로 나가지 못하게 막습니다.</td></tr>
                  <tr><td>/recommend-smart</td><td>날씨와 프로필로 오늘 코디 문장</td><td>Gemini가 실패하면 규칙 추천을 반환합니다.</td></tr>
                  <tr><td>/search/products</td><td>활성 공급원의 상품 목록</td><td>쇼핑 검색 종료 공급원은 예외를 내고, 이미지 검색은 가격 없이 반환합니다.</td></tr>
                  <tr><td>/outfit-preview</td><td>설명으로 만든 비슷한 착장 이미지</td><td>하루 횟수 제한과 결과 캐시가 있습니다. 실제 옷 사진을 합성하는 피팅은 아닙니다.</td></tr>
                  <tr><td>/stores/nearby</td><td>현재 위치 주변 의류 매장</td><td>지역 검색 다섯 건 제한을 키워드 병렬 호출로 보완합니다.</td></tr>
                </tbody>
              </table>
            </div>
            <CaseShots
              layout="pair"
              shots={[
                { src: "/weather-preview.png", alt: "AI 착장 미리보기. 핑크 니트와 베이지 코트, 청바지를 입은 사람.", caption: "착장 미리보기. 추천 옷을 입은 모습이고, 상품 사진을 몸에 붙인 피팅은 아니다." },
                { src: "/weather-products.png", alt: "추천 상품. 스웨터, 청바지, 코트 카드. 가격은 보이지 않는다.", caption: "이미지 검색 상품. 가격과 구매 링크가 없어 장바구니가 결제로 이어지지 않는다." },
              ]}
            />
          </div>
        </article>
        <article className="step">
          <em>06</em>
          <div>
            <h3>인증과 보안</h3>
            <p>비밀번호는 bcrypt 해시만 저장하고, 로그인 성공 시 JWT를 발급합니다. 앱은 그 토큰을 shared_preferences에 둡니다. OpenWeatherMap, Gemini, 네이버 키는 서버 환경 변수입니다. 관리자 라우트는 ADMIN_TOKEN이 없으면 403입니다. 옷 이미지 조회는 저장된 상대 경로가 디렉터리를 벗어나는지 확인한 뒤 파일을 엽니다.</p>
          </div>
        </article>
        <article className="step">
          <em>07</em>
          <div>
            <h3>문제와 결정</h3>
            <div className="issues" style={{ marginTop: 12 }}>
              {issues.map((issue) => (
                <article className="issue" key={issue.symptom}>
                  <div><b>SYMPTOM</b>{issue.symptom}</div>
                  <div><b>CAUSE</b>{issue.cause}</div>
                  <div><b>DECISION</b>{issue.decision}</div>
                  <div><b>CHECK</b>{issue.check}</div>
                </article>
              ))}
            </div>
          </div>
        </article>
        <article className="step">
          <em>08</em>
          <div>
            <h3>성능</h3>
            <p>같은 조건의 Before와 After 응답 시간은 측정하지 않았으므로 수치를 적지 않습니다. 줄인 것은 저장 위치와 재호출입니다. 옷 사진은 DB blob가 아니라 로컬 파일이고, 착장 미리보기는 같은 입력의 캐시를 재사용합니다. 근처 매장 검색은 키워드별 호출을 병렬로 보냅니다.</p>
          </div>
        </article>
        <article className="step">
          <em>09</em>
          <div>
            <h3>확인과 배포</h3>
            <p>상품 어댑터는 가격이 0이면 purchasable이 false인지 스크립트로 확인합니다. 앱 전체의 자동 테스트 스위트는 없습니다. 실행은 이 PC의 uvicorn입니다. 웹으로 보여줄 때는 FastAPI가 Flutter 웹 빌드를 정적 파일로 붙이며, 그 마운트는 API 라우트보다 뒤에 있어야 합니다. 예전 Cloud Run 배포 문서는 현재 실행 경로가 아닙니다.</p>
          </div>
        </article>
        <article className="step">
          <em>10</em>
          <div>
            <h3>결과와 다음</h3>
            <p>날씨 추천, 옷장 업로드, 상품 이미지 검색, 근처 매장, 착장 미리보기가 로컬 서버에서 동작합니다. 장바구니 화면은 있지만 현재 이미지 검색 공급원에는 가격과 구매 링크가 없어 결제로 이어지지 않습니다. 미리보기는 상품 사진을 몸에 합성하는 기능이 아니라, 설명으로 만든 비슷한 착장입니다. 다음은 가격이 있는 공급원 연결, 앱과 서버 파일 분리, 상시로 켜 둘 배포입니다.</p>
          </div>
        </article>
      </section>

      <p className="note">측정하지 않은 성능 수치와, 지금은 쓰지 않는 Cloud Run·Cloud SQL은 현재 구성으로 적지 않았습니다.</p>
      <p>
        관련 글: <Link href="/engineering/external-api-fallback">외부 API 대체</Link>
      </p>
    </div>
  );
}
