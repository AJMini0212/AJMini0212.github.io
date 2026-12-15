import { projects } from "@/lib/content";

type Project = (typeof projects)[number];

const shots: Record<string, { src: string; alt: string; caption: string }[]> = {
  mokjikimi: [
    {
      src: "/mokjikimi-lobby.png",
      alt: "목지키미 배포 사이트의 로비. 방 만들기와 집중, 휴식 입력이 보인다.",
      caption: "배포된 로비",
    },
    {
      src: "/mokjikimi-room.png",
      alt: "목지키미 스터디룸. 캠 자리, 얼굴 필터, 40분 타이머, 채팅이 보인다.",
      caption: "배포된 스터디룸",
    },
  ],
  "weather-style": [
    {
      src: "/weather-home.png",
      alt: "Weather Style 홈. 오늘 날씨 카드, 추천 옷을 입은 착장 미리보기, 다섯 탭이 보인다.",
      caption: "이 PC에서 연 홈. 착장 미리보기는 추천 옷을 입은 모습",
    },
  ],
};

export function ProjectDemo({ project, variant = "detail" }: { project: Project; variant?: "photos" | "detail" }) {
  const images = shots[project.slug] ?? [];
  const detail = variant === "detail";
  return (
    <div className={detail ? "demo" : "demo photos"}>
      <div>
        <div className={images.length > 1 ? "shot-row" : "shot-row one"}>
          {images.map((shot) => (
            <figure key={shot.src}>
              <img src={shot.src} alt={shot.alt} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        {detail ? (project.slug === "mokjikimi" ? <MokjiScreens /> : <WeatherScreens />) : null}
        {detail ? (
          <p className="demo-note">
            {project.slug === "mokjikimi"
              ? "위는 배포 사이트를 연 화면입니다. 아래는 같은 배치를 줄인 그림이고, 40:00은 확인에 쓴 집중 시간입니다."
              : "위는 이 PC의 서버에서 연 홈입니다. AI 착장 미리보기는 추천 옷을 입은 모습으로 넣었습니다. 아래는 같은 화면을 줄인 그림입니다."}
          </p>
        ) : null}
      </div>
      {detail ? <dl className="compose">
        {project.compose.map((item) => (
          <div key={item.path}>
            <dt>{item.path}</dt>
            <dd>{item.note}</dd>
          </div>
        ))}
      </dl> : null}
    </div>
  );
}

function MokjiScreens() {
  return (
    <div className="demo-stage">
      <figure>
        <div className="browser" aria-hidden="true">
          <div className="browser-bar"><span /><span /><span /></div>
          <div className="lobby">
            <p className="demo-kicker">집중이 자라는 곳</p>
            <strong>오늘의 집중을 시작해 볼까요?</strong>
            <div className="lobby-panel">
              <b>나의 스터디룸</b>
              <div className="demo-tabs"><em>방 만들기</em><span>코드로 입장</span></div>
              <p>닉네임</p>
              <p>방 이름</p>
              <div className="demo-times"><span>집중</span><span>휴식</span></div>
              <i>스터디룸 만들기</i>
            </div>
          </div>
        </div>
        <figcaption>로비</figcaption>
      </figure>
      <figure>
        <div className="browser" aria-hidden="true">
          <div className="browser-bar"><span /><span /><span /></div>
          <div className="room">
            <div className="room-timer"><b>40:00</b><span>집중</span></div>
            <div className="room-tiles">
              <div><span>나</span><em>필터</em></div>
              <div><span>동료</span></div>
            </div>
            <p>채팅</p>
          </div>
        </div>
        <figcaption>스터디룸</figcaption>
      </figure>
    </div>
  );
}

function WeatherScreens() {
  return (
    <div className="demo-stage demo-stage-phone">
      <figure>
        <div className="phone" aria-hidden="true">
          <div className="phone-band" />
          <div className="sky-card">
            <span>오늘 날씨</span>
            <strong>기온</strong>
          </div>
          <p>오늘의 추천 코디</p>
          <div className="outfit-row"><span>상의</span><span>하의</span></div>
          <div className="phone-tabs">
            <em>홈</em><span>날씨</span><span>검색</span><span>장바구니</span><span>마이</span>
          </div>
        </div>
        <figcaption>홈</figcaption>
      </figure>
    </div>
  );
}
