import React, { useEffect, useState } from "react";
import SettingPasswordForm from "components/user/SettingPasswordForm";
import Router, { useRouter } from "next/router";
import _get from "lodash/get";
import { postUserForgotPasswordCheckRequest } from "redux/actions/userAction";
import helpers from "utils/helpers";
import { useDispatch, useSelector } from "react-redux";

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();

  const router = useRouter();
  const token = router?.query?.token;
  const email = router?.query?.email;
  const { userForgotPassWordCheck } = useSelector((state) => state.user);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (userForgotPassWordCheck.isLoaded) {
      const data = _get(userForgotPassWordCheck, "data", []);
      if (!userForgotPassWordCheck?.isCheckSuccess) {
        Router.push("/").then((r) => helpers.toastify(data?.error?.message, "error"));
      } else {
        setIsLoaded(true);
      }
    }
  }, [userForgotPassWordCheck]);

  useEffect(() => {
    if (!router.isReady) return;
    const dataPost = {
      token: token,
      email: email
    };
    dispatch(
      postUserForgotPasswordCheckRequest({
        ...helpers.deepCloneObject(dataPost)
      })
    );
  }, [router.isReady, dispatch, token, email]);

  return (
    <>
      {isLoaded && (
        <div className="container sign-page">
          <div className="row">
            <div className="mt-5">
              <div className="col-12 d-flex justify-content-center">
                <div className="modal-form">
                  <div className="title-header-form">
                    <h1 className="title-form">パスワードを設定する </h1>
                    <h6 className="sub-title-form mt-4">以下にパスワードを入力してください </h6>
                  </div>
                  <div className="sign-form">
                    <SettingPasswordForm verifyToken={token} email={email} resetPass={true} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
