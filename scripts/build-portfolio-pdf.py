"""웹 포트폴리오 내용을 A4 배포용 PDF로 옮긴다. 수치는 측정한 것만 적는다."""

from pathlib import Path

from reportlab.lib.colors import Color, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT = ROOT / "AnJeongmin_Portfolio.pdf"
DOWNLOADS = Path(r"C:\Users\안정민\Downloads\AnJeongmin_Portfolio.pdf")

pdfmetrics.registerFont(TTFont("Malgun", r"C:\Windows\Fonts\malgun.ttf"))
pdfmetrics.registerFont(TTFont("MalgunBd", r"C:\Windows\Fonts\malgunbd.ttf"))

W, H = A4
INK = Color(20 / 255, 34 / 255, 31 / 255)
MUTED = Color(79 / 255, 107 / 255, 99 / 255)
ACCENT = Color(15 / 255, 111 / 255, 102 / 255)
PAPER = Color(247 / 255, 250 / 255, 249 / 255)
CARD = white
LINE = Color(213 / 255, 226 / 255, 222 / 255)
SOFT = Color(232 / 255, 241 / 255, 238 / 255)

ML, MR = 40, 36
CONTENT_W = W - ML - MR
PAGES = 12

BODY = ParagraphStyle(
    "body",
    fontName="Malgun",
    fontSize=9.5,
    leading=14.2,
    textColor=INK,
)
SMALL = ParagraphStyle(
    "small",
    fontName="Malgun",
    fontSize=8.2,
    leading=12.2,
    textColor=MUTED,
)
CARD_TITLE = ParagraphStyle(
    "cardtitle",
    fontName="MalgunBd",
    fontSize=11,
    leading=15,
    textColor=INK,
)
LABEL = ParagraphStyle(
    "label",
    fontName="MalgunBd",
    fontSize=8,
    leading=11,
    textColor=ACCENT,
)


def P(text, style, width):
    paragraph = Paragraph(text, style)
    pw, ph = paragraph.wrap(width, 800)
    return paragraph, ph


def draw_p(c, text, style, x, top, width):
    paragraph, ph = P(text, style, width)
    paragraph.drawOn(c, x, H - top - ph)
    return ph


def chrome(c, page, section):
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(ACCENT)
    c.rect(0, 0, 7, H, fill=1, stroke=0)
    c.setFillColor(MUTED)
    c.setFont("Malgun", 8)
    c.drawString(ML, H - 28, "안정민  ·  An Jeongmin")
    c.drawRightString(W - MR, H - 28, section)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(ML, H - 36, W - MR, H - 36)
    c.line(ML, 28, W - MR, 28)
    c.setFillColor(MUTED)
    c.setFont("Malgun", 8)
    c.drawString(ML, 16, "ajmini0212.github.io")
    c.drawRightString(W - MR, 16, f"{page}  /  {PAGES}")
    c.linkURL("https://ajmini0212.github.io/", (ML, 12, ML + 120, 26), relative=0, thickness=0)


def h1(c, text, top):
    c.setFillColor(INK)
    c.setFont("MalgunBd", 20)
    c.drawString(ML, H - top - 20, text)
    return 28


def kicker(c, text, top):
    c.setFillColor(ACCENT)
    c.setFont("MalgunBd", 8)
    c.drawString(ML, H - top - 8, text)
    return 16


def rule(c, top):
    c.setStrokeColor(LINE)
    c.setLineWidth(0.5)
    c.line(ML, H - top, W - MR, H - top)


def card(c, x, y, w, h):
    c.setFillColor(CARD)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.8)
    c.roundRect(x, y, w, h, 8, fill=1, stroke=1)


def image_box(c, path, x, y, w, h):
    c.setFillColor(SOFT)
    c.setStrokeColor(LINE)
    c.roundRect(x, y, w, h, 6, fill=1, stroke=1)
    img = ImageReader(str(path))
    iw, ih = img.getSize()
    scale = min((w - 8) / iw, (h - 8) / ih)
    dw, dh = iw * scale, ih * scale
    c.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, mask="auto")


MOKJI_STACK = ["Next.js", "TypeScript", "MediaPipe", "WebRTC", "Firestore"]
WEATHER_STACK = ["Flutter", "FastAPI", "SQLite", "JWT", "Gemini"]


def draw_chips(c, labels, x, top, max_w, filled):
    """프로젝트별 기술 이름을 줄바꿈되는 칩으로 그린다. 사용한 높이를 반환한다."""
    font, pad_x, row_h, gap = 7.5, 6, 15, 4
    cursor_x, row = 0, 0
    placed = []
    for label in labels:
        width = c.stringWidth(label, "Malgun", font) + pad_x * 2
        if cursor_x > 0 and cursor_x + width > max_w:
            row += 1
            cursor_x = 0
        placed.append((label, cursor_x, row, width))
        cursor_x += width + gap
    for label, cx, chip_row, width in placed:
        chip_y = H - top - (chip_row + 1) * row_h - chip_row * gap
        if filled:
            c.setFillColor(ACCENT)
            c.roundRect(x + cx, chip_y, width, row_h, 7, fill=1, stroke=0)
            c.setFillColor(white)
        else:
            c.setFillColor(white)
            c.setStrokeColor(ACCENT)
            c.setLineWidth(0.7)
            c.roundRect(x + cx, chip_y, width, row_h, 7, fill=1, stroke=1)
            c.setFillColor(ACCENT)
        c.setFont("Malgun", font)
        c.drawString(x + cx + pad_x, chip_y + 3.5, label)
    return (row + 1) * row_h + row * gap


def link_line(c, label, url, x, top):
    c.setFillColor(ACCENT)
    c.setFont("Malgun", 8.5)
    c.drawString(x, H - top, label)
    width = c.stringWidth(label, "Malgun", 8.5)
    c.setStrokeColor(ACCENT)
    c.setLineWidth(0.4)
    c.line(x, H - top - 1.5, x + width, H - top - 1.5)
    c.linkURL(url, (x, H - top - 4, x + width, H - top + 10), relative=0, thickness=0)
    return width


def cover(c):
    c.setFillColor(INK)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(ACCENT)
    c.rect(0, 0, 10, H, fill=1, stroke=0)
    c.setFillColor(Color(1, 1, 1, 0.72))
    c.setFont("Malgun", 9)
    c.drawString(48, H - 56, "PORTFOLIO  ·  APPLICATION  ·  2026")
    c.setFillColor(white)
    c.setFont("MalgunBd", 18)
    c.drawString(48, H - 250, "An Jeongmin")
    c.setFont("MalgunBd", 36)
    c.drawString(48, H - 300, "안정민")
    c.setStrokeColor(ACCENT)
    c.setLineWidth(2)
    c.line(48, H - 318, 148, H - 318)
    c.setFillColor(white)
    c.setFont("Malgun", 13)
    c.drawString(48, H - 352, "브라우저에서 실시간 상태를 처리하는 개발자")
    ph = draw_p(
        c,
        "신구대학교 소프트웨어. 캡스톤 목지키미에서는 자세 판정, 얼굴 필터, 스냅샷을 맡았고, Weather Style에서는 앱과 API를 구성했습니다.",
        ParagraphStyle("coverbody", parent=BODY, textColor=Color(0.86, 0.91, 0.89), fontSize=11, leading=17),
        48,
        380,
        430,
    )
    y = 380 + ph + 36
    items = [
        ("배포 서비스", "https://mokjikimi.vercel.app", "mokjikimi.vercel.app"),
        ("웹 포트폴리오", "https://ajmini0212.github.io/", "ajmini0212.github.io"),
        ("GitHub", "https://github.com/AJMini0212", "github.com/AJMini0212"),
        ("이메일", "mailto:jeongmin0212@g.shingu.ac.kr", "jeongmin0212@g.shingu.ac.kr"),
    ]
    for label, url, shown in items:
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 8)
        c.drawString(48, H - y, label)
        c.setFillColor(white)
        c.setFont("Malgun", 10)
        c.drawString(130, H - y, shown)
        width = c.stringWidth(shown, "Malgun", 10)
        c.linkURL(url, (130, H - y - 3, 130 + width, H - y + 12), relative=0, thickness=0)
        y += 22
    c.setFillColor(Color(1, 1, 1, 0.55))
    c.setFont("Malgun", 8)
    c.drawString(48, 36, "이 PDF는 웹 포트폴리오의 제출용 요약입니다. 측정하지 않은 성능 수치는 적지 않았습니다.")
    c.showPage()


def brief(c):
    chrome(c, 2, "01  /  30초 브리프")
    top = 58
    top += kicker(c, "지원 문서를 열었을 때 먼저 볼 내용", top)
    top += h1(c, "역할과 확인 경로", top)
    top += 8
    top += draw_p(
        c,
        "화면의 상태가 여러 브라우저에서 같이 움직여야 할 때, 무엇을 서버에 두고 무엇을 각 화면에 둘지 나눕니다. 신입 지원 자료이고, 프론트와 브라우저 실시간 처리가 중심입니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 22
    blocks = [
        ("01", "맡은 범위", "목지키미의 자세 판정, Canvas 필터, 스냅샷. Weather Style의 Flutter 화면과 FastAPI."),
        ("02", "팀과 개인", "목지키미는 힘들조 3인. 화면·타이머는 박진규, Firebase와 방은 김재호. Weather Style은 개인 프로젝트."),
        ("03", "확인된 동작", "배포 사이트에서 방 만들기, 40분·8분 타이머, 필터, 스냅샷. 자동 테스트 파일은 아직 없습니다."),
        ("04", "숫자", "응답 시간 Before/After는 재지 않았습니다. 줄인 것은 쓰기 횟수와, 인원에 따른 영상 화질입니다."),
    ]
    gap = 8
    col_w = (CONTENT_W - gap) / 2
    row_h = 92
    for i, (num, title, body) in enumerate(blocks):
        col = i % 2
        row = i // 2
        x = ML + col * (col_w + gap)
        y = H - top - (row + 1) * row_h - row * gap
        card(c, x, y, col_w, row_h)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 9)
        c.drawString(x + 12, y + row_h - 20, num)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 11)
        c.drawString(x + 36, y + row_h - 20, title)
        draw_p(c, body, SMALL, x + 12, H - y - row_h + 36, col_w - 24)
    top += row_h * 2 + gap + 22
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "이 문서의 순서")
    top += 18
    top += draw_p(
        c,
        "3쪽 대표 프로젝트 → 4–8쪽 목지키미(문제, 구조, 판단, 확인) → 9–10쪽 Weather Style → 11쪽 판단 색인 → 12쪽 연락처. 글은 웹 포트폴리오의 기술 판단에 있습니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 20
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "기술 스택은 프로젝트마다 다릅니다")
    top += 16
    stacks = [
        ("목지키미", "브라우저에서 자세와 영상을 처리", MOKJI_STACK, True),
        ("Weather Style", "앱 화면과 추천 API", WEATHER_STACK, False),
    ]
    box_w = (CONTENT_W - gap) / 2
    for index, (name, note, labels, filled) in enumerate(stacks):
        x = ML + index * (box_w + gap)
        c.setFillColor(ACCENT if filled else INK)
        c.setFont("MalgunBd", 10)
        c.drawString(x, H - top - 10, name)
        c.setFillColor(MUTED)
        c.setFont("Malgun", 8)
        c.drawString(x, H - top - 24, note)
        draw_chips(c, labels, x, top + 32, box_w, filled)
    c.showPage()


def projects(c):
    chrome(c, 3, "02  /  대표 프로젝트")
    top = 58
    top += kicker(c, "두 작업을 다른 역량으로 나눔", top)
    top += h1(c, "공유 상태와, 실패 뒤의 화면", top)
    top += 12
    cards = [
        (
            "01  /  캡스톤  ·  팀",
            "목지키미",
            "같이 공부하는 사람들의 뽀모도로와 거북목 알림",
            "자세 인식, 얼굴 필터, 스냅샷",
            "필터는 영상 위에 따로 그리고, 보는 쪽이 같은 함수로 그린다.",
            MOKJI_STACK,
            PUBLIC / "mokjikimi-lobby.png",
            [("배포 사이트", "https://mokjikimi.vercel.app"), ("저장소", "https://github.com/AJMini0212/mokjikimi")],
        ),
        (
            "02  /  개인",
            "Weather Style",
            "오늘 날씨에 맞춰 옷장과 상품으로 코디를 제안",
            "Flutter 화면과 FastAPI 전부",
            "Gemini와 쇼핑 API가 실패해도 추천 카드는 비우지 않는다.",
            WEATHER_STACK,
            PUBLIC / "weather-home.png",
            [
                ("저장소", "https://github.com/AJMini0212/weather-outfit-app"),
                ("서버 코드", "https://github.com/AJMini0212/weather-outfit-app/blob/main/WeatherStyle/main.py"),
            ],
        ),
    ]
    card_h = 300
    for index, item in enumerate(cards):
        k, name, summary, role, decision, stack, image, links = item
        y = H - top - card_h
        card(c, ML, y, CONTENT_W, card_h)
        image_box(c, image, ML + 12, y + 12, 210, card_h - 24)
        tx = ML + 236
        tw = CONTENT_W - 250
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 8)
        c.drawString(tx, y + card_h - 24, k)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 16)
        c.drawString(tx, y + card_h - 46, name)
        draw_p(c, summary, SMALL, tx, H - (y + card_h - 58), tw)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 8.5)
        c.drawString(tx, y + card_h - 108, "맡은 일")
        draw_p(c, role, SMALL, tx, H - (y + card_h - 120), tw)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 8.5)
        c.drawString(tx, y + card_h - 160, "판단")
        decision_top = H - (y + card_h - 172)
        decision_h = draw_p(c, decision, SMALL, tx, decision_top, tw)
        stack_top = decision_top + decision_h + 12
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 8)
        c.drawString(tx, H - stack_top - 8, "기술 스택")
        draw_chips(c, stack, tx, stack_top + 12, tw, filled=(index == 0))
        lx = tx
        for label, url in links:
            lx += link_line(c, label, url, lx, H - (y + 36)) + 16
        top += card_h + 12
    c.showPage()


def mokji_context(c):
    chrome(c, 4, "03  /  목지키미")
    top = 58
    top += kicker(c, "문제  ·  기간  ·  담당", top)
    top += h1(c, "자세와 시간을 같은 방에 두기", top)
    top += 10
    top += draw_p(
        c,
        "스터디룸에 모인 사람들이 같은 뽀모도로를 쓰고, 거북목이 되면 얼굴 위 필터로 알립니다. 캠 영상은 서버에 저장하지 않고 참가자 브라우저 사이에 직접 전달합니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 18
    facts = [
        ("문제", "노트북 카메라로 자세를 판정하고, 그 결과를 상대 화면과 방 기록에 어떻게 남길 것인가."),
        ("기간", "2026 캡스톤. 팀 힘들조. 배포는 GitHub main을 Vercel이 HTTPS로 서비스합니다."),
        ("내 담당", "MediaPipe 자세 판정, Canvas 필터, 거북목일 때의 JPEG 스냅샷."),
        ("팀 담당", "스터디룸 화면, 공동 타이머, 대시보드는 박진규. Firebase 인증, 방 생성, 실시간 동기화는 김재호."),
    ]
    for title, body in facts:
        c.setFillColor(ACCENT)
        c.circle(ML + 4, H - top - 5, 3, fill=1, stroke=0)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 10)
        c.drawString(ML + 16, H - top - 9, title)
        used = draw_p(c, body, BODY, ML + 16, top + 16, CONTENT_W - 16)
        top += 16 + used + 12
    top += 6
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "사용자가 거치는 순서")
    top += 16
    steps = [
        ("1", "방 만들기", "집중·휴식은 1분에서 180분. 범위 밖은 거절됩니다."),
        ("2", "코드로 입장", "6자리 코드가 Firestore 문서 이름입니다."),
        ("3", "같이 공부", "캠, 필터, 채팅, 같은 타이머."),
        ("4", "돌아보기", "스냅샷은 켠 사람만. 점수는 대시보드."),
    ]
    box_w = (CONTENT_W - 18) / 4
    for i, (num, title, body) in enumerate(steps):
        x = ML + i * (box_w + 6)
        y = H - top - 118
        card(c, x, y, box_w, 118)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 12)
        c.drawString(x + 10, y + 92, num)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 9)
        c.drawString(x + 10, y + 72, title)
        draw_p(c, body, SMALL, x + 10, H - y - 40, box_w - 20)
    c.showPage()


def mokji_arch(c):
    chrome(c, 5, "04  /  목지키미 구조")
    top = 58
    top += kicker(c, "영상과 상태를 다른 경로로", top)
    top += h1(c, "브라우저끼리 영상, 문서에는 상태", top)
    top += 8
    top += draw_p(
        c,
        "영상은 브라우저끼리 보내고, 공유할 상태만 Firestore에 둡니다. 미디어 서버는 없습니다. 아래 구조는 팀 시스템이고, 구현은 자세·필터·스냅샷입니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 16
    rows = [
        ("화면 상태", "Firestore", "방, 타이머, 참가자, 채팅, 스냅샷, 하루 통계. 누가 쓸 수 있는지는 보안 규칙이 정합니다."),
        ("영상과 음성", "WebRTC", "브라우저끼리 연결. 다른 망이면 서버가 요청마다 TURN 계정을 발급합니다."),
        ("서버가 하는 일", "Route Handler", "TURN 발급, 방 나가기, 하루 한 번 방 청소. 키는 서버 환경 변수에만 있습니다."),
    ]
    for title, tag, body in rows:
        y = H - top - 72
        card(c, ML, y, CONTENT_W, 72)
        c.setFillColor(SOFT)
        c.roundRect(ML + 12, y + 24, 92, 22, 11, fill=1, stroke=0)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 8)
        c.drawCentredString(ML + 58, y + 31, tag)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 11)
        c.drawString(ML + 118, y + 44, title)
        draw_p(c, body, SMALL, ML + 118, H - y - 28, CONTENT_W - 136)
        top += 82
    top += 6
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "디렉터리")
    top += 16
    dirs = [
        ("app", "로비, 스터디룸, 대시보드"),
        ("hooks", "자세 판정, 캠과 마이크"),
        ("lib", "필터, 타이머, WebRTC"),
        ("app/api", "TURN, 방 나가기, 청소"),
    ]
    box_w = (CONTENT_W - 18) / 4
    for i, (name, note) in enumerate(dirs):
        x = ML + i * (box_w + 6)
        y = H - top - 70
        card(c, x, y, box_w, 70)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 9)
        c.drawString(x + 10, y + 46, name)
        draw_p(c, note, SMALL, x + 10, H - y - 28, box_w - 20)
    c.showPage()


def decision_posture(c):
    chrome(c, 6, "05  /  판단  ·  자세")
    top = 58
    top += kicker(c, "내 담당  ·  MediaPipe", top)
    top += h1(c, "절대 각도 대신 맞춘 자세", top)
    top += 10
    top += draw_p(
        c,
        "노트북 카메라는 화면 아래에 있습니다. 바른 자세도 절대 각도로 보면 거북목으로 나왔습니다. 그래서 기준값을 버리고, 그 사람이 맞춘 자세와의 차이로 판정합니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 18
    cols = [
        ("읽기", "MediaPipe Pose로 코와 귀 위치를 브라우저에서 읽습니다. 모델 버전은 1.0.1로 고정했습니다."),
        ("기준", "맞춘 자세는 그 브라우저의 localStorage에만 있습니다. 서버로 보내지 않습니다."),
        ("판정", "절대 임계값이 아니라 기준과의 차이를 봅니다. 기준이 없으면 기본값으로만 시작합니다."),
    ]
    box_w = (CONTENT_W - 12) / 3
    for i, (title, body) in enumerate(cols):
        x = ML + i * (box_w + 6)
        y = H - top - 150
        card(c, x, y, box_w, 150)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 8)
        c.drawString(x + 12, y + 124, f"0{i + 1}")
        c.setFillColor(INK)
        c.setFont("MalgunBd", 12)
        c.drawString(x + 12, y + 104, title)
        draw_p(c, body, SMALL, x + 12, H - y - 40, box_w - 24)
    top += 172
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "트레이드오프")
    top += 16
    top += draw_p(
        c,
        "사람마다 기준을 한 번 맞춰야 합니다. 그 대신 카메라 높이가 다른 노트북에서도 같은 절대 각도로 오판하지 않습니다. 기준을 계정에 저장해 기기를 넘기는 기능은 아직 없습니다. 로그인은 Firebase 익명 인증입니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 20
    note_h = 64
    card(c, ML, H - top - note_h, CONTENT_W, note_h)
    draw_p(
        c,
        "스냅샷은 거북목일 때의 JPEG만 방에 남깁니다.  약 240픽셀, 10만 자 이하만 보안 규칙이 허용합니다. 방에 들어올 때마다 공유는 꺼져 있고, 사용자가 켤 때만 기록됩니다. 전체 영상은 저장하지 않습니다.",
        SMALL,
        ML + 14,
        top + 12,
        CONTENT_W - 28,
    )
    c.showPage()


def decision_filter(c):
    chrome(c, 7, "06  /  판단  ·  필터")
    top = 58
    top += kicker(c, "내 담당  ·  Canvas", top)
    top += h1(c, "필터는 영상 위에 따로 그립니다", top)
    top += 10
    top += draw_p(
        c,
        "필터가 그려진 캔버스를 그대로 보내면, 보낸 사람 탭이 가려질 때 브라우저가 캔버스 갱신을 멈춥니다. 상대에게는 정지 화면이 갑니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 16
    rows = [
        ("원본", "카메라 영상은 가공하지 않고 상대에게 갑니다. 카메라와 마이크를 켜고 끄는 일은 replaceTrack만 사용합니다."),
        ("좌표", "코와 귀, 고른 필터를 초당 약 열 번 비신뢰 채널로 보냅니다. 값이 하나 빠져도 재전송하지 않습니다."),
        ("그림", "보는 브라우저는 원격 영상 위에 같은 drawFilter를 올립니다. 좌표는 0에서 1이라 타일 크기가 달라도 맞습니다."),
    ]
    for title, body in rows:
        y = H - top - 58
        card(c, ML, y, CONTENT_W, 58)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 10)
        c.drawString(ML + 14, y + 34, title)
        draw_p(c, body, SMALL, ML + 70, H - y - 14, CONTENT_W - 86)
        top += 68
    top += 4
    image_box(c, PUBLIC / "mokjikimi-room.png", ML, H - top - 210, CONTENT_W, 210)
    top += 222
    top += draw_p(
        c,
        "맞바꾼 것은 필터와 영상의 프레임 일치입니다.  대신 탭이 가려져도 원본 전송은 유지되고, 필터를 바꿔도 영상 협상을 다시 하지 않습니다. 위 화면은 배포 사이트의 스터디룸입니다.",
        SMALL,
        ML,
        top,
        CONTENT_W,
    )
    c.showPage()


def mokji_check(c):
    chrome(c, 8, "07  /  확인과 한계")
    top = 58
    top += kicker(c, "측정한 것과 아직 없는 것", top)
    top += h1(c, "성능 숫자는 적지 않습니다", top)
    top += 10
    top += draw_p(
        c,
        "같은 조건의 Before와 After 응답 시간은 재지 않았습니다. 대신 쓰기 횟수를 줄이는 쪽을 택했습니다. 타이머는 매초 저장하지 않고 시작 시각, 남은 시간, 버전만 트랜잭션으로 바꿉니다. 자세 통계는 모았다가 약 1분에 한 번 더합니다. 영상 화질은 상대 수에 따라 720p에서 360p까지 낮춥니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    top += 18
    headers = ["구분", "확인한 내용", "아직 없는 내용"]
    rows = [
        ("동작", "1–180분 밖 입력은 거절. 40분·8분 방이 그 시간으로 표시.", "자동 단위 테스트와 통합 테스트 파일."),
        ("보안", "스냅샷 길이, 채팅 300자, 본인 글만 생성. 키는 서버에만.", "소셜 계정으로 기록을 잇는 로그인."),
        ("운영", "main 푸시 후 Vercel HTTPS. Cron은 비밀 값이 맞을 때만.", "직접 둔 서버, nginx, 인증서 설정."),
    ]
    col_w = [70, 230, CONTENT_W - 300]
    row_h = 62
    c.setFillColor(INK)
    c.roundRect(ML, H - top - 24, CONTENT_W, 24, 4, fill=1, stroke=0)
    x = ML
    c.setFillColor(white)
    c.setFont("MalgunBd", 8)
    for i, header in enumerate(headers):
        c.drawString(x + 8, H - top - 16, header)
        x += col_w[i]
    top += 24
    for kind, done, missing in rows:
        y = H - top - row_h
        c.setFillColor(CARD)
        c.setStrokeColor(LINE)
        c.rect(ML, y, CONTENT_W, row_h, fill=1, stroke=1)
        _, ph_done = P(done, SMALL, col_w[1] - 16)
        _, ph_missing = P(missing, SMALL, col_w[2] - 16)
        text_top = top + (row_h - max(ph_done, ph_missing)) / 2
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 9)
        c.drawString(ML + 8, H - text_top - 8, kind)
        draw_p(c, done, SMALL, ML + col_w[0] + 8, text_top, col_w[1] - 16)
        draw_p(c, missing, SMALL, ML + col_w[0] + col_w[1] + 8, text_top, col_w[2] - 16)
        top += row_h
    top += 16
    top += draw_p(
        c,
        "빈 방 청소는 하루 한 번이라, 버튼을 누르지 않고 떠난 방이 다음 새벽까지 남을 수 있습니다. 새로고침은 퇴장이 아닙니다. 방 나가기만 삭제 API를 호출하고, 다른 접속자가 없을 때만 방을 지웁니다. 이 삭제의 서버 구현은 김재호 범위이고, 새로고침과 버튼을 나눈 이유는 팀 결정으로 문서에 남아 있습니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    c.showPage()


def weather_context(c):
    chrome(c, 9, "08  /  Weather Style")
    top = 58
    top += kicker(c, "개인 프로젝트  ·  앱과 API", top)
    top += h1(c, "추천이 끊겨도 화면은 남기기", top)
    top += 10
    text_w = CONTENT_W - 176
    image_top = top
    top += draw_p(
        c,
        "Flutter 화면과 FastAPI를 한 저장소에 두었습니다. 홈, 날씨, 검색, 옷장, 장바구니, 마이페이지와 인증, 추천, 상품 검색을 직접 구성했습니다. 공개 URL로 배포된 서비스는 아니고, 이 PC의 서버에서 날씨 추천, 옷장 업로드, 상품 이미지 검색을 확인했습니다.",
        BODY,
        ML,
        top,
        text_w,
    )
    image_box(c, PUBLIC / "weather-home.png", ML + text_w + 16, H - image_top - 268, 156, 268)
    top += 16
    facts = [
        ("문제", "날씨 API와 추천 모델이 실패해도 화면이 비지 않게, 끊긴 쇼핑 API를 다른 공급원으로 바꾸기."),
        ("데이터", "사용자와 옷장 목록은 SQLite 파일. 옷 사진은 행이 아니라 디스크 경로. 예전 Cloud SQL은 지금은 쓰지 않습니다."),
        ("인증", "비밀번호는 bcrypt, 로그인은 JWT. 서버 코드는 WeatherStyle/main.py 입니다."),
    ]
    for title, body in facts:
        c.setFillColor(INK)
        c.setFont("MalgunBd", 10)
        c.drawString(ML, H - top - 10, title)
        used = draw_p(c, body, BODY, ML + 52, top, text_w - 52)
        top += max(used, 14) + 12
    top = max(top, image_top + 268) + 14
    draw_p(
        c,
        "화면의 기온은 촬영 시점의 응답이라 성과로 적지 않습니다. AI 착장 미리보기는 추천 옷을 입은 모습으로 넣었습니다.",
        SMALL,
        ML,
        top,
        CONTENT_W,
    )
    c.showPage()


def weather_decision(c):
    chrome(c, 10, "09  /  판단  ·  외부 API")
    top = 58
    top += kicker(c, "실패를 빈 화면으로 끝내지 않음", top)
    top += h1(c, "공급원이 바뀌어도 경로는 유지", top)
    top += 10
    blocks = [
        (
            "추천 문장",
            "Gemini에 날씨, 프로필, 옷장 목록을 넘깁니다. 최대 세 번 다시 시도하고, 키가 없거나 할당량이 떨어지면 기온 구간과 비·눈·바람·습도 규칙으로 바꿉니다. 모델이 죽어도 홈의 코디 카드는 남습니다.",
        ),
        (
            "상품 검색",
            "공급원마다 검색 함수를 두고 환경 변수로 고릅니다. 네이버 쇼핑 검색은 2026년 7월 31일에 종료되어, 같은 키로 아직 동작하는 네이버 이미지 검색을 기본으로 둡니다.",
        ),
        (
            "가격이 없는 결과",
            "이미지 검색에는 가격과 구매 링크가 없습니다. 상품에 구매 불가를 내려 주고 장바구니를 결제로 쓰지 않습니다. 가격이 필요하면 다른 공급원을 추가하고 화면이 부르는 경로는 그대로 둡니다.",
        ),
    ]
    for title, body in blocks:
        _, used = P(body, BODY, CONTENT_W - 28)
        box_h = used + 40
        card(c, ML, H - top - box_h, CONTENT_W, box_h)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 10)
        c.drawString(ML + 14, H - top - 18, title)
        draw_p(c, body, BODY, ML + 14, top + 28, CONTENT_W - 28)
        top += box_h + 10
    top += 6
    top += draw_p(
        c,
        "근처 매장은 지역 검색이 한 번에 다섯 건이라, 의류 키워드 여러 개를 병렬로 호출한 뒤 이름과 주소로 중복을 뺍니다. 날씨 API의 영문 도시명은 한글 지명으로 바꾼 다음 검색합니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    c.showPage()


def index_page(c):
    chrome(c, 11, "10  /  판단 색인")
    top = 58
    top += kicker(c, "웹 포트폴리오의 기술 판단과 같은 내용", top)
    top += h1(c, "면접에서 펼칠 네 가지", top)
    top += 12
    rows = [
        (
            "01",
            "필터를 영상 위에 따로 그림",
            "목지키미 · 본인",
            "보낸 탭이 가려져도 원본 영상은 가게 하고, 좌표만 초당 약 열 번 보냅니다.",
            "https://ajmini0212.github.io/engineering/filter-and-video/",
        ),
        (
            "02",
            "타이머를 매초 저장하지 않음",
            "목지키미 · 팀",
            "시작 시각, 남은 시간, 버전만 두고 각 화면이 계산합니다. 버전을 먼저 올린 쪽만 구간을 넘깁니다.",
            "https://ajmini0212.github.io/engineering/shared-timer/",
        ),
        (
            "03",
            "새로고침과 방 삭제를 분리",
            "목지키미 · 팀",
            "방 나가기만 삭제합니다. 놓고 간 방은 30분 비활성 뒤, 하루 한 번 새벽 청소가 지웁니다.",
            "https://ajmini0212.github.io/engineering/room-lifecycle/",
        ),
        (
            "04",
            "외부 API가 끊겨도 추천",
            "Weather Style · 본인",
            "Gemini 실패 시 기온 규칙. 종료된 쇼핑 검색 대신 이미지 검색. 가격이 없으면 결제에 쓰지 않습니다.",
            "https://ajmini0212.github.io/engineering/external-api-fallback/",
        ),
    ]
    for num, title, owner, body, url in rows:
        box_h = 78
        y = H - top - box_h
        card(c, ML, y, CONTENT_W, box_h)
        c.setFillColor(ACCENT)
        c.setFont("MalgunBd", 11)
        c.drawString(ML + 14, y + 50, num)
        c.setFillColor(INK)
        c.setFont("MalgunBd", 11)
        c.drawString(ML + 44, y + 50, title)
        c.setFillColor(MUTED)
        c.setFont("Malgun", 8)
        c.drawRightString(W - MR - 14, y + 52, owner)
        draw_p(c, body, SMALL, ML + 44, H - y - 40, CONTENT_W - 130)
        link_line(c, "글 보기", url, W - MR - 62, H - (y + 18))
        top += box_h + 8
    top += 8
    top += draw_p(
        c,
        "2번과 3번은 스터디룸과 Firebase를 맡은 팀원의 구현이 포함됩니다. 본인 발표와 면접에서는 1번과 4번, 그리고 자세 기준 판단을 중심으로 설명합니다.",
        BODY,
        ML,
        top,
        CONTENT_W,
    )
    c.showPage()


def contact(c):
    chrome(c, 12, "11  /  연락")
    top = 58
    top += kicker(c, "제출 전 확인", top)
    top += h1(c, "코드와 서비스로 이어서 보기", top)
    top += 12
    rows = [
        ("이름", "안정민  ·  An Jeongmin"),
        ("소속", "신구대학교 소프트웨어"),
        ("이메일", "jeongmin0212@g.shingu.ac.kr"),
        ("GitHub", "github.com/AJMini0212"),
        ("웹 포트폴리오", "ajmini0212.github.io"),
        ("목지키미", "mokjikimi.vercel.app"),
        ("Weather Style", "저장소의 WeatherStyle/main.py  ·  공개 배포 URL 없음"),
    ]
    for label, value in rows:
        c.setFillColor(MUTED)
        c.setFont("Malgun", 9)
        c.drawString(ML, H - top, label)
        c.setFillColor(INK)
        c.setFont("Malgun", 10)
        c.drawString(ML + 110, H - top, value)
        top += 22
    top += 8
    links = [
        ("이메일", "mailto:jeongmin0212@g.shingu.ac.kr"),
        ("GitHub", "https://github.com/AJMini0212"),
        ("웹 포트폴리오", "https://ajmini0212.github.io/"),
        ("목지키미", "https://mokjikimi.vercel.app"),
        ("서버 코드", "https://github.com/AJMini0212/weather-outfit-app/blob/main/WeatherStyle/main.py"),
    ]
    x = ML
    for label, url in links:
        x += link_line(c, label, url, x, top) + 18
        if x > W - 140:
            x = ML
            top += 20
    top += 28
    c.setFillColor(INK)
    c.setFont("MalgunBd", 11)
    c.drawString(ML, H - top, "이 파일에 없는 것")
    top += 16
    missing = [
        "응답 시간, 사용자 수, 테스트 커버리지처럼 재지 않은 수치.",
        "OpenAI 피드백 봇. 계획에만 있고 호출 코드는 없습니다.",
        "Weather Style의 결제. 현재 상품 공급원에는 가격이 없습니다.",
        "목지키미의 화면·타이머·Firebase를 본인이 전부 구현했다는 표현.",
    ]
    for line in missing:
        c.setFillColor(ACCENT)
        c.circle(ML + 4, H - top - 4, 2.4, fill=1, stroke=0)
        used = draw_p(c, line, BODY, ML + 16, top - 4, CONTENT_W - 16)
        top += used + 8
    c.showPage()


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUT), pagesize=A4)
    c.setTitle("안정민 · 포트폴리오")
    c.setAuthor("안정민")
    c.setSubject("브라우저에서 실시간 상태를 처리하는 개발자")
    c.setCreator("ajm-portfolio")
    cover(c)
    brief(c)
    projects(c)
    mokji_context(c)
    mokji_arch(c)
    decision_posture(c)
    decision_filter(c)
    mokji_check(c)
    weather_context(c)
    weather_decision(c)
    index_page(c)
    contact(c)
    c.save()
    DOWNLOADS.write_bytes(OUT.read_bytes())
    print(OUT)
    print(DOWNLOADS)
    print(OUT.stat().st_size)


if __name__ == "__main__":
    main()
