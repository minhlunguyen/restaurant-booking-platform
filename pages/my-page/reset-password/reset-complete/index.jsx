import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect } from "react";
import helpers from "utils/helpers";
import { MYPAGE_ACCOUNT_SETTING_LINK } from "config/AllLink";

export default function ResetCompletePage() {
  const router = useRouter();
  const email = router.query.email;
  const urlRedirect = router.query?.urlRedirect;
  useEffect(() => {
    helpers.clearAllLocalStorage(); // Logout after reset pwd
    helpers.redirectCallback(urlRedirect ? urlRedirect : MYPAGE_ACCOUNT_SETTING_LINK, 3000);
  }, [urlRedirect]);
  return (
    <>
      <div className="container sign-page page-notification">
        <div className="row box-inner page-noti-complete">
          <div className="col-12 d-flex justify-content-center">
            <div className="modal-confirm">
              <div className="img-confirm-success mt-4">
                <Image src="/images/iconSetPWComplete.svg" alt="" layout="fill" />
              </div>
              <div className="d-flex justify-content-center flex-column fo-12 mt-2 mb-4">
                <span className="text-center text-reset-pass-complete">
                  {email}
                  <br />
                  パスワード再設定メールを送信しました
                  <br />
                  メール内のURLよりパスワードを再設定してください
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
