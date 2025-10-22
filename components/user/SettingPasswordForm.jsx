import { Field, Formik } from "formik";
import { validationResetPassword } from "utils/validation/user";
import React, { useEffect, useState } from "react";
import {
  postUserSettingPasswordRequest,
  postUserLoginRequest,
  postUserForgotPasswordChangeRequest
} from "redux/actions/userAction";
import helpers from "utils/helpers";
import { useDispatch, useSelector } from "react-redux";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import Router from "next/router";
import i18n from "i18n";
import ButtonSubmit from "components/common/ButtonSubmit";
import InputPassword from "components/common/InputPassword";
import { SETTING_PASSWORD_COMPLETE } from "config/AllLink";

export default function SettingPasswordForm({ verifyToken, email, resetPass = false }) {
  const dispatch = useDispatch();
  const { userSettingPassword, userLogin, userForgotPasswordChange } = useSelector((state) => state.user);
  const [isLoading, setIsLoading] = useState(false);
  const [userPassword, setUserPassword] = useState("");

  useEffect(() => {
    const data = resetPass ? _get(userForgotPasswordChange, "data", []) : _get(userSettingPassword, "data", []);
    setIsLoading(resetPass ? userForgotPasswordChange.loading : userSettingPassword.loading);
    if (!_isEmpty(data)) {
      if (resetPass) {
        Router.push(SETTING_PASSWORD_COMPLETE + "?resetPass=true");
      } else {
        dispatch(
          postUserLoginRequest({
            email: email,
            password: userPassword,
            deviceId: helpers.getDeviceIdBase64()
          })
        );
      }
    }
  }, [userSettingPassword, userForgotPasswordChange, email, resetPass, userPassword, dispatch]);

  useEffect(() => {
    const data = _get(userLogin, "data", []);
    setIsLoading(userLogin.loading);
    if (data?.token) {
      helpers.storeUserLogged(data);
      helpers.storeAuthToken(data.token, data.refreshToken);
      Router.push(SETTING_PASSWORD_COMPLETE);
    }
  }, [userLogin]);

  return (
    <>
      <Formik
        initialValues={{ password: "", password_confirmation: "" }}
        onSubmit={(values) => {
          const dataPost = resetPass
            ? {
                password: values.password,
                password_confirmation: values.password_confirmation,
                token: verifyToken,
                email: email
              }
            : {
                password: values.password,
                password_confirmation: values.password_confirmation,
                verifyToken: verifyToken,
                email: email
              };
          setUserPassword(values.password);
          if (resetPass) {
            dispatch(postUserForgotPasswordChangeRequest(dataPost));
          } else {
            dispatch(postUserSettingPasswordRequest(dataPost));
          }
        }}
        validationSchema={validationResetPassword}
      >
        {(props) => {
          const { values, touched, errors, handleChange, handleBlur, handleSubmit } = props;
          return (
            <form onSubmit={handleSubmit}>
              <Field
                label={i18n.t("form.newPassword")}
                placeholder={i18n.t("form.newPassword")}
                name="password"
                component={InputPassword}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <Field
                label={i18n.t("form.newPasswordConfirm")}
                placeholder={i18n.t("form.newPasswordConfirm")}
                name="password_confirmation"
                component={InputPassword}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <ButtonSubmit
                disabled={!_isEmpty(errors) || _isEmpty(values.password) ? true : false}
                isLoading={isLoading}
                btnName={i18n.t("form.settingPassword")}
              />
              <div className="mt-3 extend-description">
                <ul>
                  <li className="ps-3">大文字１文字以上</li>
                  <li className="ps-3">小文字１文字以上</li>
                  <li className="ps-3">数字1 以上</li>
                  <li className="ps-3">最低８文字以上</li>
                </ul>
              </div>
            </form>
          );
        }}
      </Formik>
    </>
  );
}
