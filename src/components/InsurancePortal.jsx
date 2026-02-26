import { useNavigate } from "react-router-dom";
import "./InsurancePortal.css";
import logoImg from "../assets/logo.png";

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InsurancePortal() {
  const navigate = useNavigate();
  return (
    <div className="ip-page">
      {/* Header */}
      <header className="ip-header">
        <div className="ip-header__inner">
          <a href="#" className="ip-logo">
            <img src={logoImg} alt="Rakuten 楽天ほけん" className="ip-logo__img" />
          </a>
        </div>
        <nav className="ip-header__nav">
          <a href="#" className="ip-header__nav-link">マイページ</a>
        </nav>
      </header>

      {/* Main */}
      <main className="ip-main">
        <h1 className="ip-title">熱中症のほけん</h1>

        <div className="ip-actions">
          <button className="ip-btn ip-btn--primary" onClick={() => navigate("/apply")}>
            <span>追加申込へ</span>
            <ChevronRight />
          </button>
          <button className="ip-btn ip-btn--outline">
            <span>マイページへ</span>
            <ChevronRight />
          </button>
        </div>

        <div className="ip-info-box">
          <p className="ip-info-box__title">マイページでできること</p>
          <p className="ip-info-box__text">
            登録情報の変更（改姓・住所変更・メールアドレスや電話番号の変更）ができます。<br />
            保険金請求ができます。<br />
            各種書類（約款・重要事項説明書）のダウンロードができます。
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="ip-footer">
        <hr className="ip-footer__divider" />
        <div className="ip-footer__body">
          <a href="#" className="ip-footer__faq-link">「熱中症のほけん」のよくあるご質問</a>
          <p className="ip-footer__legal">
            募集代理店　　楽天インシュアランスプランニング株式会社<br />
            引受少額短期保険業者　楽天少額短期保険株式会社<br />
            正式保険名称　小口医療保険（熱中症保障保険特約）
          </p>
          <p className="ip-footer__approval">承認番号：R112506006（2025/6/17）</p>
        </div>
        <div className="ip-footer__copyright">
          © Rakuten SS Insurance Co., Ltd.
        </div>
      </footer>
    </div>
  );
}
