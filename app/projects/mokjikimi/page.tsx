import type { Metadata } from "next";
import Link from "next/link";
import { CaseShots } from "@/components/CaseShots";
import { ProjectDemo } from "@/components/ProjectDemo";
import { ProjectLead } from "@/components/ProjectLead";
import { profile, project } from "@/lib/content";

export const metadata: Metadata = { title: "목지키미" };

const issues = [
  {
    symptom: "다른 망에서 영상이 붙지 않음",
    cause: "STUN만으로는 NAT를 넘지 못함",
    decision: "서버가 요청마다 TURN 계정을 발급",
    check: "키가 없으면 같은 망의 STUN으로 동작",
  },
  {
    symptom: "필터를 입힌 영상이 멈춤",
    cause: "보낸 탭이 가려지면 캔버스 갱신이 멈춤",
    decision: "원본 트랙과 얼굴 좌표 채널을 분리",
    check: "보는 쪽이 같은 drawFilter로 그림",
  },
  {
    symptom: "새로고침이 빈 방을 지움",
    cause: "페이지 종료를 퇴장으로 처리함",
    decision: "방 나가기만 삭제 API를 호출",
    check: "버튼 없이 떠난 방은 Cron이 정리",
  },
  {
    symptom: "바른 자세가 거북목으로 보임",
    cause: "낮은 노트북 카메라의 절대 각도",
    decision: "사용자 기준 자세와의 차이로 판정",
    check: "기준은 브라우저에만 저장",
  },
];

export default function MokjikimiPage() {
  return (
    <div className="wrap">
      <p className="kicker">개발 내용 · {project.team}</p>
      <h1>{project.name}</h1>
      <p className="lede">{project.summary}</p>
      <div className="row">
        <a className="btn" href={profile.live}>배포 사이트</a>
        <a className="btn-ghost" href={project.repo}>저장소</a>
      </div>
      <ProjectDemo project={project} />
      <ProjectLead project={project} />

      <section className="section steps">
        <article className="step">
          <em>01</em>
          <div>
            <h3>개요</h3>
            <p>스터디룸에 모인 사람들이 같은 뽀모도로를 쓰고, 거북목이 되면 얼굴 위 필터로 알립니다. 캠 영상은 서버에 저장하지 않고 참가자 브라우저 사이에 직접 전달합니다.</p>
            <CaseShots shots={[{ src: "/mokjikimi-lobby.png", alt: "목지키미 로비. 방 만들기, 닉네임, 집중과 휴식 분 입력이 보인다.", caption: "배포된 로비. 집중과 휴식은 1분에서 180분까지 받는다." }]} />
          </div>
        </article>
        <article className="step">
          <em>02</em>
          <div>
            <h3>맡은 일</h3>
            <p>본인은 MediaPipe로 자세를 판정하고, Canvas 필터를 그리며, 거북목일 때의 JPEG를 방에 남겼습니다. 스터디룸 화면과 공동 타이머, 대시보드는 박진규가, Firebase 인증과 방 생성, 실시간 동기화는 김재호가 맡았습니다. 아래 구조에는 팀 시스템이 포함되고, 구현은 본인 범위입니다.</p>
          </div>
        </article>
        <article className="step">
          <em>03</em>
          <div>
            <h3>구조</h3>
            <div className="flow-grid" style={{ marginTop: 12 }}>
              <article className="flow">
                <strong>화면 상태</strong>
                <p>브라우저와 Firestore. 방, 타이머, 참가자, 채팅, 스냅샷.</p>
              </article>
              <article className="flow">
                <strong>영상과 음성</strong>
                <p>브라우저와 브라우저. WebRTC mesh. 직접 경로가 없으면 TURN.</p>
              </article>
              <article className="flow">
                <strong>서버 전용</strong>
                <p>Next.js Route Handler. TURN 발급, 방 삭제, 하루 한 번 청소.</p>
              </article>
            </div>
            <p style={{ marginTop: 12 }}>필터는 영상 위에 따로 그립니다. 보낸 사람은 코와 귀 좌표만 보내고, 보는 사람이 같은 함수로 캔버스에 그립니다.</p>
            <CaseShots shots={[{ src: "/mokjikimi-filters.png", alt: "얼굴 필터 목록. 거북이 가면이 선택되어 있고, 거북목일 때와 항상 쓰기 중 하나를 고른다.", caption: "고른 필터는 카메라 영상 위에 따로 그린다. 다른 참가자에게는 필터 종류와 얼굴 좌표가 간다." }]} />
          </div>
        </article>
        <article className="step">
          <em>04</em>
          <div>
            <h3>데이터</h3>
            <p>관계형 테이블이 아니라 Firestore 문서입니다. 보안 규칙이 누가 무엇을 쓸 수 있는지를 정합니다. 하루 합계는 사용자별 daily 문서에 모이고, 자세 기록 화면에서 읽습니다.</p>
            <CaseShots shots={[{ src: "/mokjikimi-dashboard.png", alt: "자세 기록 화면. 오늘 점수, 거북목 0회, 집중 0분, 최근 7일 빈 기록이 보인다.", caption: "자세 기록. 이 화면은 카메라를 켜기 전인 익명 계정이고, 점수는 기록이 쌓인 뒤에 채워진다." }]} />
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr><th>문서</th><th>관계</th><th>이렇게 나눈 이유</th></tr>
                </thead>
                <tbody>
                  <tr><td>rooms</td><td>방 1개</td><td>이름, 집중·휴식 길이, 공동 타이머. 참가자는 timer만 수정합니다.</td></tr>
                  <tr><td>members</td><td>방 1 : 참가자 N</td><td>닉네임, 자세, 캠·마이크, 접속 시각. 본인 문서만 수정합니다.</td></tr>
                  <tr><td>messages</td><td>방 1 : 채팅 N</td><td>생성만 가능하고 300자 이하입니다.</td></tr>
                  <tr><td>signals</td><td>임시 우편함</td><td>offer와 answer, ICE를 받은 쪽이 처리 후 지웁니다. 영상 바이트는 없습니다.</td></tr>
                  <tr><td>snapshots</td><td>참가자 1 : 0..1</td><td>멤버 문서와 분리해 heartbeat마다 사진이 다시 내려가지 않게 했습니다.</td></tr>
                  <tr><td>daily</td><td>사용자 1 : 날짜 N</td><td>자세 점수와 집중 시간의 하루 합계. 본인만 읽고 씁니다.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>
        <article className="step">
          <em>05</em>
          <div>
            <h3>서버 경로</h3>
            <p>브라우저가 직접 호출하는 서버 경로는 세 개입니다. 나머지 상태 변경은 Firestore 규칙 안에서 이뤄집니다.</p>
            <div className="table-wrap" style={{ marginTop: 12 }}>
              <table>
                <thead>
                  <tr><th>경로</th><th>하는 일</th><th>거절 조건</th></tr>
                </thead>
                <tbody>
                  <tr><td>POST /api/turn</td><td>TURN 계정을 발급합니다.</td><td>서버 키가 없으면 STUN만 반환합니다.</td></tr>
                  <tr><td>POST /api/rooms/[code]/leave</td><td>본인을 내보내고, 다른 접속자가 없으면 방을 지웁니다.</td><td>방 나가기 버튼 외의 종료에서는 호출하지 않습니다.</td></tr>
                  <tr><td>GET /api/cron/cleanup-rooms</td><td>30분 이상 비활성인 방을 지웁니다.</td><td>CRON_SECRET이 아니면 401입니다.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>
        <article className="step">
          <em>06</em>
          <div>
            <h3>인증과 보안</h3>
            <p>로그인은 Firebase 익명 인증입니다. 소셜 계정으로 기록을 잇는 기능은 아직 없습니다. 스냅샷은 JPEG data URL과 10만 자 이하만 허용하고, 채팅은 본인 이름으로 300자까지 생성만 됩니다. TURN과 Admin 키는 서버 환경 변수에만 있습니다. 계획에 있던 OpenAI 피드백 봇은 호출 코드가 없습니다.</p>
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
            <p>같은 조건의 Before와 After 응답 시간은 측정하지 않았으므로 수치를 적지 않습니다. 대신 쓰기 횟수를 줄이는 설계를 택했습니다. 타이머는 매초 저장하지 않고 startedAt, remainingMs, version만 트랜잭션으로 바꿉니다. 자세 통계는 브라우저에 모았다가 약 1분에 한 번 더합니다. 영상 화질은 상대 수에 따라 720p에서 360p 쪽으로 낮춥니다.</p>
          </div>
        </article>
        <article className="step">
          <em>09</em>
          <div>
            <h3>확인과 배포</h3>
            <p>자동 테스트 프레임워크는 아직 없습니다. 확인한 동작은 집중·휴식 분 입력이 1분에서 180분 밖이면 거절되고, 40분과 8분으로 만든 방에 그 시간이 표시되는 것입니다. 운영 배포는 GitHub main을 Vercel이 HTTPS로 서비스합니다. 자체 nginx나 인증서 설정은 없습니다.</p>
            <CaseShots shots={[{ src: "/mokjikimi-timer.png", alt: "공동 뽀모도로. 집중 40분, 휴식 8분, 타이머 40:00과 채팅 입력.", caption: "40분·8분으로 만든 방. 시작 전 타이머가 그 집중 시간을 표시한다." }]} />
          </div>
        </article>
        <article className="step">
          <em>10</em>
          <div>
            <h3>결과와 다음</h3>
            <p>배포된 서비스에서 자세 필터와 스냅샷, 공동 타이머, 방 입장이 동작합니다. 남은 한계는 익명 계정, 대략 여섯 명까지의 메시, Firestore에 넣는 스냅샷 용량, 하루 한 번인 방 청소입니다. 다음은 계정 로그인, 스냅샷의 Storage 이전, 타이머 계산과 보안 규칙 테스트입니다.</p>
          </div>
        </article>
      </section>

      <p className="note">측정하지 않은 성능 수치와 연결하지 않은 기술은 이 사례에 넣지 않았습니다.</p>
      <p>
        관련 글: <Link href="/engineering/filter-and-video">필터와 영상</Link>
        {" · "}
        <Link href="/engineering/shared-timer">공동 타이머</Link>
        {" · "}
        <Link href="/engineering/room-lifecycle">방 수명</Link>
      </p>
    </div>
  );
}
