import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MYPAGE_PROFILE_LINK, SIGN_IN_LINK } from "config/AllLink";
import Image from "next/image";
import { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";

export default function SettingPasswordCompletePage() {
  const router = useRouter();
  const [urlRedirect, setUrlRedirect] = useState("#");
  const [buttonName, setButtonName] = useState(null);
  useEffect(() => {
    if (!router.isReady) return;
    const resetPass = router.query?.resetPass;
    if (!_isEmpty(resetPass) && JSON.parse(resetPass)) {
      setUrlRedirect(SIGN_IN_LINK);
      setButtonName("ログイン画面へ進む");
    } else {
      setUrlRedirect(MYPAGE_PROFILE_LINK + "?firstTime=true");
      setButtonName("プロフィール編集");
    }
  }, [router.isReady, router.query]);
  return (
    <>
      <div className="container sign-page page-notification">
        <div className="row box-inner page-noti-complete">
          <div className="col-12 d-flex justify-content-center">
            <div className="modal-confirm">
              <div className="img-confirm-success mt-4">
                <Image src="/images/iconSetPWComplete.svg" alt="" layout="fill" />
              </div>
              <div className="d-flex justify-content-center flex-column">
                <span className="text-center title-confirm-success">パスワードが変更されました</span>
                <p className="text-center description-confirm-success">次に、新しいパスワードでサインインします</p>
              </div>
              <div className="btn-noti-confirm">
                <Link href={urlRedirect} passHref>
                  <button className="btn btn-submit">
                    <span>{buttonName}</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
