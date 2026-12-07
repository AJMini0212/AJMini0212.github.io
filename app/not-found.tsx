import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <p className="kicker">404</p>
      <h1>없는 페이지입니다.</h1>
      <p className="lede">메뉴에 있는 여섯 경로만 사용합니다.</p>
      <p>
        <Link href="/">홈으로</Link>
      </p>
    </div>
  );
}
