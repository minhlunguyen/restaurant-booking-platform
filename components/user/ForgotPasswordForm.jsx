import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { validationForgotPassword } from "utils/validation/user";
import { postUserForgotPasswordRequest } from "redux/actions/userAction";
import { useDispatch, useSelector } from "react-redux";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import Router from "next/router";
import ButtonSubmit from "components/common/ButtonSubmit";
import { MYPAGE_RESET_EMAIL_COMPLETE, SIGN_IN_LINK } from "config/AllLink";
import i18n from "i18n";

export default function ForgotPasswordForm() {
  const dispatch = useDispatch();
  const { userForgotPassword } = useSelector((state) => state.user);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    setIsLoading(userForgotPassword.loading);
    const data = _get(userForgotPassword, "data", []);
    if (data?.result) {
      Router.push(MYPAGE_RESET_EMAIL_COMPLETE + "?email=" + email + "&urlRedirect=" + SIGN_IN_LINK);
    }
  }, [userForgotPassword, dispatch, email]);

  return (
    <>
      <Formik
        initialValues={{ email: "" }}
        onSubmit={(values) => {
          setEmail(values.email);
          const dataPost = {
            email: values.email
          };
          dispatch(postUserForgotPasswordRequest(dataPost));
        }}
        validationSchema={validationForgotPassword}
      >
        {(props) => {
          const { values, touched, errors, handleChange, handleBlur, handleSubmit } = props;
          return (
            <form onSubmit={handleSubmit}>
              <label className="input-required mb-0" htmlFor="email">
                {" "}
                {i18n.t("form.email")}
              </label>
              <input
                name="email"
                type="text"
                placeholder={i18n.t("placeholder.emailForgotPassword")}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={errors.email && touched.email && "error"}
              />
              {errors.email && touched.email && <div className="input-feedback">{errors.email}</div>}
              <ButtonSubmit
                disabled={!_isEmpty(errors) || _isEmpty(values.email) ? true : false}
                isLoading={isLoading}
                btnName={i18n.t("form.submit")}
              />
            </form>
          );
        }}
      </Formik>
    </>
  );
}
