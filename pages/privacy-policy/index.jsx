import React from "react";
import constants from "utils/constants";
import TopMenu from "components/common/TopMenu";
import ButtonBackToTop from "components/common/ButtonBackToTop";
import helpers from "utils/helpers";
import BackgroundTop from "components/common/BackgroundTop";
import { SIGN_IN_LINK } from "config/AllLink";

const PrivacyPolicy = () => {
  return (
    <>
      {helpers.getUserLogged() ? (
        <TopMenu />
      ) : (
        <div className="page-not-logged">
          <BackgroundTop link={SIGN_IN_LINK} />
        </div>
      )}
      <div className="container privacy-page">
        <div className="row">
          <div className="col-12">
            <p className="title">プライバシーポリシー</p>
          </div>
          <div className="col-12">
            <p className="content-text">
              {constants.BRAND_NAME}
              （以下，「当社」といいます。）は，本ウェブサイト上で提供するサービス（以下,「本サービス」といいます。）における，ユーザーの個人情報の取扱いについて，以下のとおりプライバシーポリシー（以下，「本ポリシー」といいます。）を定めます。
            </p>
          </div>
          <div className="col-12">
            <p className="content-title">第1条（個人情報）</p>
            <p className="content-text">
              「個人情報」とは，個人情報保護法にいう「個人情報」を指すものとし，生存する個人に関する情報であって，当該情報に含まれる氏名，生年月日，住所，電話番号，連絡先その他の記述等により特定の個人を識別できる情報及び容貌，指紋，声紋にかかるデータ，及び健康保険証の保険者番号などの当該情報単体から特定の個人を識別できる情報（個人識別情報）を指します。
            </p>
            <p className="content-title">第2条（個人情報の収集方法）</p>
            <p className="content-text">
              当社は，ユーザーが利用登録をする際に氏名，生年月日，住所，電話番号，メールアドレスなどの個人情報をお尋ねすることがあります。
            </p>
            <p className="content-title">第3条（個人情報を収集・利用する目的）</p>
            <p className="content-text">
              当社が個人情報を収集・利用する目的は，以下のとおりです。
              <br />
              当社サービスの提供・運営のため <br />
              ユーザーからのお問い合わせに回答するため（本人確認を行うことを含む）
              <br />
              ユーザーが利用中のサービスの新機能，更新情報，キャンペーン等及び当社が提供する他のサービスの案内のメールを送付するため{" "}
              <br />
              メンテナンス，重要なお知らせなど必要に応じたご連絡のため <br />
              利用規約に違反したユーザーや，不正・不当な目的でサービスを利用しようとするユーザーの特定をし，ご利用をお断りするため{" "}
              <br />
              ユーザーにご自身の登録情報の閲覧や変更，削除，ご利用状況の閲覧を行っていただくため <br />
              有料サービスにおいて，ユーザーに利用料金を請求するため <br />
              上記の利用目的に付随する目的
            </p>
            <p className="content-title">第4条（利用目的の変更）</p>
            <p className="content-text">
              当社は，利用目的が変更前と関連性を有すると合理的に認められる場合に限り，個人情報の利用目的を変更するものとします。
              <br />
              利用目的の変更を行った場合には，変更後の目的について，当社所定の方法により，ユーザーに通知し，または本ウェブサイト上に公表するものとします。
            </p>
            <p className="content-title">第5条（個人情報に関する開示等、苦情および相談への対応）</p>
            <p className="content-text">
              当社は、個人情報に関して当社が公表した手続きに基づいて本人から自己の情報の開示、訂正・追加・削除、または利用若しくは提供の拒否、並びに苦情及び相談の申し出を受けた場合、適切な本人確認を実施した上、すみやかに対応します。
            </p>
            <p className="content-title">第6条（個人情報の利用停止等）</p>
            <ol className="content-text">
              <li>
                当社は，本人から，個人情報が，利用目的の範囲を超えて取り扱われているという理由，または不正の手段により取得されたものであるという理由により，その利用の停止または消去（以下，「利用停止等」といいます。）を求められた場合には，遅滞なく必要な調査を行います。
              </li>
              <li>
                前項の調査結果に基づき，その請求に応じる必要があると判断した場合には，遅滞なく，当該個人情報の利用停止等を行います。
                当社は，前項の規定に基づき利用停止等を行った場合，または利用停止等を行わない旨の決定をしたときは，遅滞なく，これをユーザーに通知します。
              </li>
              <li>
                前2項にかかわらず，利用停止等に多額の費用を有する場合その他利用停止等を行うことが困難な場合であって，ユーザーの権利利益を保護するために必要なこれに代わるべき措置をとれる場合は，この代替策を講じるものとします。
              </li>
            </ol>
            <p className="content-title">第7条（プライバシーポリシーの変更）</p>
            <p className="content-text">
              本ポリシーの内容は，法令その他本ポリシーに別段の定めのある事項を除いて，ユーザーに通知することなく，変更することができるものとします。{" "}
              <br />
              当社が別途定める場合を除いて，変更後のプライバシーポリシーは，本ウェブサイトに掲載したときから効力を生じるものとします。
            </p>
            <p className="content-title">第8条（お問い合わせ窓口）</p>
            <p className="content-text">
              本ポリシーに関するお問い合わせや、個人情報に関する通知、開示、訂正・追加・削除、利用停止又は消去の請求を行う場合は，下記のメールアドレスまでお願いいたします。
              <br />
              社名：{constants.BRAND_NAME} <br />
              Eメールアドレス：{constants.BRAND_EMAIL}
            </p>
          </div>
        </div>
      </div>
      <ButtonBackToTop />
    </>
  );
};

export default PrivacyPolicy;
