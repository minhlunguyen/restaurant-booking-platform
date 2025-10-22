import React, { useEffect, useState } from "react";
import BackgroundTop from "components/common/BackgroundTop";
import Link from "next/link";
import { HOME_PAGE, SIGN_IN_LINK } from "config/AllLink";
import { useSelector } from "react-redux";
import Router from "next/router";
import Image from "next/image";

export default function ForgotPasswordConfirmPage() {
  const [email, setEmail] = useState("");

  const { userForgotPassword } = useSelector((state) => state.user);
  useEffect(() => {
    if (userForgotPassword.email) {
      setEmail(userForgotPassword.email);
    } else {
      Router.push(HOME_PAGE);
    }
  }, [userForgotPassword]);
  return (
    <>
      <div className="container forgot-password">
        <div className="row">
          <BackgroundTop />
          <div className="col-12 d-flex justify-content-center">
            <div className="modal-forgot-pass-confirm">
              <div className="d-flex justify-content-center">
                <p className="text-center description-pass-forgot-confirm">
                  {email}
                  <br />
                  パスワード再設定メールを送信しました <br />
                  メール内のURLよりパスワードを再設定してください
                </p>
              </div>
              <div className="btn-confirm-layout">
                <Link href={SIGN_IN_LINK} passHref>
                  <button className="btn btn-submit">
                    <span>OK</span>
                  </button>
                </Link>
              </div>

              <div className="account-link text-center">
                <div className="link-confirm">
                  <Link href={SIGN_IN_LINK}>
                    <a>
                      <b>メールアプリを開く</b>
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
