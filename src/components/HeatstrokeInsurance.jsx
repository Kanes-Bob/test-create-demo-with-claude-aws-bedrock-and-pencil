import { useState } from "react";
import { HelpModal } from "./HelpModal";
import "./HeatstrokeInsurance.css";

const MONTHLY_PLANS = [
  {
    id: "anshin",
    label: "安心プラン",
    recommended: true,
    treatment: "10,000円/回",
    hospitalization: "30,000円/回",
    fee: "230円",
  },
  {
    id: "kihon",
    label: "基本プラン",
    recommended: false,
    treatment: "7,000円/回",
    hospitalization: "30,000円/回",
    fee: "220円",
  },
  {
    id: "otegaru",
    label: "お手軽プラン",
    recommended: false,
    treatment: "5,000円/回",
    hospitalization: "10,000円/回",
    fee: "200円",
  },
];

const DAILY_PERIODS = ["1日", "2日", "3日", "4日", "5日", "6日", "7日"];
const DAILY_FEES = { "1日": "100円", "2日": "110円", "3日": "120円", "4日": "130円", "5日": "140円", "6日": "150円", "7日": "160円" };

const HELP_MODALS = {
  treatment: {
    title: "治療保険金",
    content: "被保険者が保険期間中に日射または熱射による身体の障害を被り、医師の判断により日本国内の病院等で点滴治療を受けた場合に保険金をお支払いします。",
    noteBox: "【注意】治療保険金は、次の熱中症を対象としてお支払いします。\n\n日単位契約の場合、１回目の熱中症\n月単位契約の場合、２回目までの熱中症\n\n詳しくは重要事項説明書（契約概要・注意喚起情報）をご確認ください。",
  },
  hospitalization: {
    title: "入院保険金",
    content: "被保険者が保険期間中に日射または熱射による身体の障害を被り、その治療を目的とする継続した2日（1泊2日）以上の入院（日本国内の病院等での入院に限ります）を開始した場合に保険金をお支払いします。",
    noteBox: "【注意】入院保険金は、次の熱中症を対象としてお支払いします。\n\n日単位契約の場合、１回目の熱中症\n月単位契約の場合、２回目までの熱中症\n\n詳しくは重要事項説明書（契約概要・注意喚起情報）をご確認ください。",
  },
  paymentDeadline: {
    title: "保険料決済の期限",
    content: "保険開始が当日午前10時の場合は、当日午前9時までに楽天ペイ（オンライン決済）にて決済を完了していただく必要があります。\n保険開始が翌日または翌日以降の午前0時の場合は、保険開始日時より前に楽天ペイ（オンライン決済）にて決済を完了していただく必要があります。",
    noteBox: null,
  },
};

function HelpIcon({ onClick }) {
  return (
    <button className="help-icon-btn" onClick={onClick} aria-label="ヘルプ">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="7" stroke="#888" strokeWidth="1.5" />
        <text x="8" y="12" textAnchor="middle" fontSize="9" fill="#888" fontFamily="sans-serif" fontWeight="bold">?</text>
      </svg>
    </button>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 1L6 6L11 1" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SelectRow({ label, required, hint, hintWarning, children }) {
  return (
    <div className="hs-form__row">
      <label className="hs-form__label">
        {required && <span className="hs-form__required">*</span>}
        {label}
      </label>
      {children}
      {hint && <p className={`hs-form__hint${hintWarning ? " hs-form__hint--warning" : ""}`}>{hint}</p>}
    </div>
  );
}

export function HeatstrokeInsurance() {
  const [tab, setTab] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState("anshin");
  const [selectedPeriod, setSelectedPeriod] = useState("7日");
  const [memberCount, setMemberCount] = useState("");
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const currentPlan = MONTHLY_PLANS.find((p) => p.id === selectedPlan);
  const footerFee = tab === "monthly" ? currentPlan.fee : DAILY_FEES[selectedPeriod];
  const footerFeeNum = footerFee.replace("円", "");

  return (
    <div className="hs-page">
      <header className="hs-header">
        <div className="hs-header__inner">
          <a href="#" className="hs-logo">
            <svg className="hs-logo__icon" width="60" height="18" viewBox="0 0 60 18" fill="none">
              <text x="0" y="14" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="13" fill="#BF0000">Rakuten</text>
            </svg>
            <span className="hs-logo__divider" />
            <span className="hs-logo__text">楽天ほけん</span>
          </a>
        </div>
        <nav className="hs-header__nav">
          <a href="#" className="hs-header__nav-link">マイページ</a>
        </nav>
      </header>

      <main className="hs-main">
        <section className="hs-hero">
          <div className="hs-hero__content">
            <h1 className="hs-hero__title">熱中症の治療に<br />そなえよう</h1>
            <p className="hs-hero__badge">熱中症による点滴・入院で保険金お支払い</p>
            <p className="hs-hero__badge">午前<strong>９</strong>時までの決済で当日午前<strong>10</strong>時から保障スタート</p>
          </div>
          <div className="hs-hero__art" aria-hidden="true">
            <div className="hs-hero__sun" />
          </div>
        </section>

        <p className="hs-section-label">ご希望の条件を選択してください</p>

        <div className="hs-tabs">
          <button
            className={`hs-tab${tab === "daily" ? " hs-tab--active" : ""}`}
            onClick={() => setTab("daily")}
          >
            日単位
          </button>
          <button
            className={`hs-tab${tab === "monthly" ? " hs-tab--active" : ""}`}
            onClick={() => setTab("monthly")}
          >
            月単位
          </button>
        </div>

        <div className="hs-product-btn-row">
          <button className="hs-product-btn" onClick={() => setShowProductDetail((v) => !v)}>
            商品の内容 {showProductDetail ? "▲" : "▼"}
          </button>
        </div>

        <div className="hs-form">
          <p className="hs-form__note">※は必須項目です<br />氏名（名）と生年月日は変更できません</p>

          <SelectRow label="保険開始日時" required hint={null}>
            <div className="hs-form__select-wrap">
              <span className="hs-form__select-display">2025年7月1日（火） 午前10時00分</span>
              <ChevronDown />
            </div>
          </SelectRow>

          {tab === "monthly" ? (
            <SelectRow
              label="保険終了日時"
              required
              hint="暑さが続く10月までがおすすめ!"
              hintWarning
            >
              <div className="hs-form__select-wrap">
                <span className="hs-form__select-display">2025年10月1日（水）午後11時59分</span>
                <ChevronDown />
              </div>
            </SelectRow>
          ) : (
            <SelectRow
              label="保険期間"
              required
              hint="保険期間は１日から７日の間でお選びいただけます"
            >
              <div className="hs-form__multi-select">
                <div className="hs-form__select-wrap">
                  <select
                    className="hs-form__select"
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                  >
                    {DAILY_PERIODS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <ChevronDown />
                </div>
                <div className="hs-form__select-wrap" style={{ marginTop: 8 }}>
                  <span className="hs-form__select-display">2025年7月7日（月） 午後11時59分</span>
                  <ChevronDown />
                </div>
              </div>
            </SelectRow>
          )}

          <SelectRow label="加入人数" required>
            <div className="hs-form__select-wrap">
              <select
                className="hs-form__select"
                value={memberCount}
                onChange={(e) => setMemberCount(e.target.value)}
              >
                <option value="">選択してください</option>
                <option value="1">1人</option>
                <option value="2">2人</option>
                <option value="3">3人</option>
                <option value="4">4人</option>
              </select>
              <ChevronDown />
            </div>
          </SelectRow>

          <div className="hs-form__row">
            <label className="hs-form__label">プラン選択</label>
            <div className="hs-plans">
              {MONTHLY_PLANS.map((plan) => (
                <label
                  key={plan.id}
                  className={`hs-plan-card${selectedPlan === plan.id ? " hs-plan-card--selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={plan.id}
                    checked={selectedPlan === plan.id}
                    onChange={() => setSelectedPlan(plan.id)}
                    className="hs-plan-card__radio"
                  />
                  <div className="hs-plan-card__inner">
                    <div className="hs-plan-card__title-row">
                      <span className="hs-plan-card__radio-circle" />
                      <span className="hs-plan-card__name">{plan.label}</span>
                      {plan.recommended && <span className="hs-plan-card__badge">おすすめ!</span>}
                    </div>
                    <p className="hs-plan-card__subtitle">サブタイトル</p>
                    <div className="hs-plan-card__coverage-label">保障内容</div>
                    <div className="hs-plan-card__detail-row">
                      <span className="hs-plan-card__detail-label">
                        治療保険金
                        <HelpIcon onClick={(e) => { e.preventDefault(); setActiveModal("treatment"); }} />
                      </span>
                      <span className="hs-plan-card__detail-value">{plan.treatment}</span>
                    </div>
                    <div className="hs-plan-card__detail-row">
                      <span className="hs-plan-card__detail-label">
                        入院保険金
                        <HelpIcon onClick={(e) => { e.preventDefault(); setActiveModal("hospitalization"); }} />
                      </span>
                      <span className="hs-plan-card__detail-value">{plan.hospitalization}</span>
                    </div>
                  </div>
                </label>
              ))}
            </div>
            <p className="hs-form__hint">ここに注釈テキストが入ります。</p>
          </div>
        </div>

        {showProductDetail && (
          <div className="hs-product-detail">
            <h2 className="hs-product-detail__title">保険料と保障内容</h2>

            <div className="hs-pricing-table-wrap">
              <table className="hs-pricing-table">
                <thead>
                  <tr>
                    <th>プラン</th>
                    <th>お手軽</th>
                    <th>基本</th>
                    <th>安心</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hs-pricing-table__section-header">
                    <td colSpan={4}>保険料</td>
                  </tr>
                  <tr>
                    <td>月払</td>
                    <td>200円</td>
                    <td>220円</td>
                    <td>230円</td>
                  </tr>
                  <tr className="hs-pricing-table__section-header">
                    <td colSpan={4}>保障内容</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="hs-pricing-table__label-wrap">
                        治療保険金
                        <HelpIcon onClick={() => setActiveModal("treatment")} />
                      </span>
                    </td>
                    <td>5,000円/回</td>
                    <td>7,000円/回</td>
                    <td>10,000円/回</td>
                  </tr>
                  <tr>
                    <td>
                      <span className="hs-pricing-table__label-wrap">
                        入院保険金
                        <HelpIcon onClick={() => setActiveModal("hospitalization")} />
                      </span>
                    </td>
                    <td colSpan={2}>10,000円/回</td>
                    <td>30,000円/回</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="hs-coverage-sections-wrap">
            <div className="hs-coverage-section">
              <h3 className="hs-coverage__title">治療保険金</h3>
              <p className="hs-coverage__amount">{currentPlan.treatment.replace("/回", "")} <span>/ 回</span></p>
              <div className="hs-coverage__image-wrap">
                <div className="hs-coverage__image hs-coverage__image--drip" />
              </div>
              <p className="hs-coverage__desc">
                日射または熱射による身体の障害を被り、医師の判断により日本国内の病院等で点滴治療を受けた場合に保険金をお支払いします。
              </p>
            </div>

            <div className="hs-coverage-section">
              <h3 className="hs-coverage__title">入院保険金</h3>
              <p className="hs-coverage__amount">{currentPlan.hospitalization.replace("/回", "")} <span>/ 回</span></p>
              <div className="hs-coverage__image-wrap">
                <div className="hs-coverage__image hs-coverage__image--hospital" />
              </div>
              <p className="hs-coverage__desc">
                日射または熱射による身体の障害を被り、その治療を目的とする継続した２日（１泊２日）以上の入院を開始（日本国内の病院等での入院に限ります。）した場合に保険金をお支払いします。
              </p>
            </div>
            </div>

            <p className="hs-disclaimer">
              本内容は概要を説明したものです。<br />
              詳細は重要事項説明書（契約概要・注意喚起情報）と約款などを必ずご確認ください。<br /><br />
              熱中症のほけんは、楽天ペイアカウントをお持ちの方がご加入いただける保険です。
            </p>

            <div className="hs-conditions">
              <p>契約者：楽天ペイアカウント保有者</p>
              <p>被保険者：契約者本人・契約者の子・配偶者・父母から選択</p>
              <p>居住：日本国内であること</p>
              <p>契約者の年齢：申込時点で18歳以上</p>
              <p>被保険者の年齢：保障開始時点で0歳～99歳</p>
              <p>保険料の支払：楽天ペイ（オンライン決済）。楽天ポイント・楽天キャッシュもご利用いただけます。</p>
            </div>

            <a href="#" className="hs-faq-link">よくあるご質問はこちら</a>

            <div className="hs-footer-legal">
              <p>※募集代理店は保険契約の媒介を行うもので、保険契約の締結権はありません。</p>
              <p>募集代理店 楽天インシュアランスプランニング株式会社<br />
              引受少額短期保険業者 楽天少額短期保険株式会社<br />
              正式保険名称 小口医療保険（熱中症保障保険特約）</p>
              <p>承認番号：R112506006（2025/6/17）</p>
              <p>© Rakuten SS Insurance Co., Ltd.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="hs-footer">
        <div className="hs-footer__price-row">
          <span className="hs-footer__price-label">
            一人あたり<br />
            保険料（{tab === "monthly" ? "月払" : "一時払"}）
          </span>
          <span className="hs-footer__price">
            {footerFeeNum}
            <span className="hs-footer__price-unit">円</span>
          </span>
        </div>
        <button className="hs-footer__cta">申込み手続きに進む</button>
      </footer>

      {activeModal && (
        <HelpModal
          title={HELP_MODALS[activeModal].title}
          content={HELP_MODALS[activeModal].content}
          noteBox={HELP_MODALS[activeModal].noteBox}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
