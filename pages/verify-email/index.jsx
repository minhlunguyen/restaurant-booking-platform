import React, { useEffect, useState } from "react";
import SettingPasswordForm from "components/user/SettingPasswordForm";
import { getUserVerifyEmailRequest } from "redux/actions/userAction";
import { useDispatch, useSelector } from "react-redux";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import { useRouter } from "next/router";

const VerifyEmailPage = () => {
  const dispatch = useDispatch();
  const { userVerifyEmail } = useSelector((state) => state.user);
  const [verifyInfo, setVerifyInfo] = useState({});
  const router = useRouter();

  const { token, email } = router.query;
  useEffect(() => {
    if (token) {
      const params = { verifyToken: token, email: email };
      dispatch(getUserVerifyEmailRequest(params));
    }
  }, [token, dispatch]);// eslint-disable-line

  useEffect(() => {
    const data = _get(userVerifyEmail, "data", {});
    if (!_isEmpty(data)) {
      setVerifyInfo(data);
    }
  }, [userVerifyEmail]);// eslint-disable-line

  return (
    <>
      {!_isEmpty(verifyInfo) && (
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
                    <SettingPasswordForm verifyToken={token} email={email} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VerifyEmailPage;
