import React from "react";
import ForgotPasswordForm from "components/user/ForgotPasswordForm";
import BackgroundTop from "components/common/BackgroundTop";
import { HOME_PAGE } from "config/AllLink";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="container reset-password px-0">
        <BackgroundTop link={HOME_PAGE} />
        <div className="row mx-0">
          <div className="col-12 fo-24 px-3">
            <b>パスワード再設定する</b>
          </div>
          <div className="col-12 my-4 fo-14 px-3">
            アカウント作成時のEメールを入力し
            <br />
            てください
          </div>
          <div className="col-12 px-3">
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
    </>
  );
}
