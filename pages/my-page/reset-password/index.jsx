import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import { MYPAGE_ACCOUNT_SETTING_LINK, MYPAGE_RESET_EMAIL_COMPLETE, SIGN_IN_LINK } from "config/AllLink";
import BackgroundTop from "components/common/BackgroundTop";
import { postUserForgotPasswordRequest, getUserProfileRequest } from "redux/actions/userAction";
import { validationForgotPassword } from "/utils/validation/user";
import i18n from "i18n";
import ButtonSubmit from "components/common/ButtonSubmit";
import { Formik } from "formik";

const ResetPassword = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState({});

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    }
  }, [router.isReady, dispatch, id]);

  useEffect(() => {
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    } else {
      dispatch(getUserProfileRequest());
    }
  }, [dispatch]);
  const { userProfile, userForgotPassword } = useSelector((state) => state.user);
  useEffect(() => {
    const data = _get(userProfile, "data", {});
    if (!_isEmpty(data)) {
      setUserInfo(data);
    }
  }, [userProfile]);
  useEffect(() => {
    const data = _get(userForgotPassword, "data", {});
    if (!_isEmpty(data)) {
      Router.push(MYPAGE_RESET_EMAIL_COMPLETE + "?email=" + userInfo.email + "&urlRedirect=" + SIGN_IN_LINK);
    }
  }, [userForgotPassword, userInfo.email]);
  return (
    <>
      {!_isEmpty(userInfo) && (
        <div className="container reset-password px-0">
          <BackgroundTop link={MYPAGE_ACCOUNT_SETTING_LINK} />
          <div className="row mx-0">
            <div className="col-12 fo-24 px-3">
              <b>パスワード再設定する</b>
            </div>
            <div className="col-12 my-4 px-3 fo-14">
              アカウント作成時のEメールを入力し
              <br />
              てください
            </div>
            <div className="col-12 px-3">
              <Formik
                initialValues={{
                  email: userInfo.email || ""
                }}
                onSubmit={(values) => {
                  const dataPost = {
                    email: userInfo.email
                  };
                  dispatch(postUserForgotPasswordRequest(dataPost));
                  setIsLoading(true);
                }}
                validationSchema={validationForgotPassword}
              >
                {(props) => {
                  const { values, errors, handleSubmit } = props;
                  return (
                    <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
                      <div className="card">
                        <div className="card h-100">
                          <div className="card-body">
                            <div className="row gutters form-profile">
                              <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                                <div className="form-group">
                                  <label className="input-required mb-0" htmlFor="email">
                                    {i18n.t("form.email")}
                                  </label>
                                  <input
                                    name="email"
                                    type="text"
                                    value={values.email}
                                    className="input-email"
                                    disabled
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="row gutters">
                              <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                                <ButtonSubmit
                                  disabled={!_isEmpty(errors)}
                                  isLoading={isLoading}
                                  btnName={i18n.t("form.buttonComplete")}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  );
                }}
              </Formik>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResetPassword;
