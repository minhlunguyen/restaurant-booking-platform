import { Field, Formik } from "formik";
import { validationLogin } from "utils/validation/user";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FORGOT_PASSWORD_LINK, SIGN_UP_LINK, SIGN_UP_CUSTOMER_INFO_LINK } from "config/AllLink";
import { useDispatch, useSelector } from "react-redux";
import { postUserLoginRequest } from "redux/actions/userAction";
import helpers from "utils/helpers";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import Router from "next/router";
import i18n from "i18n";
import ButtonSubmit from "components/common/ButtonSubmit";
import InputPassword from "components/common/InputPassword";
import { useRouter } from "next/router";
import constants from "utils/constants";

export default function LoginForm() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { userLogin } = useSelector((state) => state.user);
  const [isLoading, setIsLoading] = useState(false);
  const { callbackUrl } = router?.query ? router.query : {};

  useEffect(() => {
    const data = _get(userLogin, "data", []);
    setIsLoading(userLogin.loading);
    if (data?.token) {
      helpers.storeUserLogged(data);
      helpers.storeAuthToken(data.token, data.refreshToken);
      helpers.eventGA({
        action: constants.EVENT_GA_NAME.login,
        paramsSet: { user_id: data._id }
      });
      if (data.firstTimeLogin) {
        Router.push(SIGN_UP_CUSTOMER_INFO_LINK).then((r) =>
          helpers.toastify(i18n.t("message.userLoginSuccess"), "success")
        );
      } else {
        Router.push(callbackUrl ? callbackUrl : "/").then((r) =>
          helpers.toastify(i18n.t("message.userLoginSuccess"), "success")
        );
      }
    }
  }, [userLogin, callbackUrl]);
  return (
    <>
      <Formik
        initialValues={{ email: "", password: "" }}
        onSubmit={(values) => {
          const dataPost = {
            email: values.email,
            password: values.password,
            deviceId: helpers.getDeviceIdBase64()
          };
          dispatch(postUserLoginRequest(dataPost));
        }}
        validationSchema={validationLogin}
      >
        {(props) => {
          const { values, touched, errors, handleChange, handleBlur, handleSubmit } = props;
          return (
            <form onSubmit={handleSubmit}>
              <label className="input-required" htmlFor="email">
                Eメール
              </label>
              <input
                name="email"
                placeholder={i18n.t("placeholder.email")}
                type="text"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email && touched.email && "error"}
              />
              {errors.email && touched.email && <div className="input-feedback">{errors.email}</div>}
              <Field
                label="バスワード"
                placeholder={i18n.t("placeholder.password")}
                name="password"
                component={InputPassword}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <ButtonSubmit
                disabled={!_isEmpty(errors) || _isEmpty(values.email) ? true : false}
                isLoading={isLoading}
                btnName="ログイン "
              />
              <div className="account-link text-center">
                <div className="forgot-pass mr-1">
                  <Link href={FORGOT_PASSWORD_LINK}>
                    <a className="text-decoration-none fo-16">
                      <b>パスワードを忘れた方はこちら</b>
                    </a>
                  </Link>
                </div>
              </div>
            </form>
          );
        }}
      </Formik>
    </>
  );
}
