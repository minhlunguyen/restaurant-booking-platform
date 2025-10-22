export const actionTypes = {
  POST_USER_LOGIN_REQUEST: "@USER/POST_USER_LOGIN_REQUEST",
  POST_USER_LOGIN_SUCCESS: "@USER/POST_USER_LOGIN_SUCCESS",
  POST_USER_LOGIN_FAILED: "@USER/POST_USER_LOGIN_FAILED",
  POST_USER_FORGOT_PASSWORD_REQUEST: "@USER/POST_USER_FORGOT_PASSWORD_REQUEST",
  POST_USER_FORGOT_PASSWORD_SUCCESS: "@USER/POST_USER_FORGOT_PASSWORD_SUCCESS",
  POST_USER_FORGOT_PASSWORD_FAILED: "@USER/POST_USER_FORGOT_PASSWORD_FAILED",
  GET_USER_FORGOT_PASSWORD_CONFIRM: "@USER/GET_USER_FORGOT_PASSWORD_CONFIRM",
  POST_USER_FORGOT_PASSWORD_CHECK_REQUEST: "@USER/POST_USER_FORGOT_PASSWORD_CHECK_REQUEST",
  POST_USER_FORGOT_PASSWORD_CHECK_SUCCESS: "@USER/POST_USER_FORGOT_PASSWORD_CHECK_SUCCESS",
  POST_USER_FORGOT_PASSWORD_CHECK_FAILED: "@USER/POST_USER_FORGOT_PASSWORD_CHECK_FAILED",
  POST_USER_FORGOT_PASSWORD_CHANGE_REQUEST: "@USER/POST_USER_FORGOT_PASSWORD_CHANGE_REQUEST",
  POST_USER_FORGOT_PASSWORD_CHANGE_SUCCESS: "@USER/POST_USER_FORGOT_PASSWORD_CHANGE_SUCCESS",
  POST_USER_FORGOT_PASSWORD_CHANGE_FAILED: "@USER/POST_USER_FORGOT_PASSWORD_CHANGE_FAILED",
  USER_SIGNUP_REQUEST: "@USER/USER_SIGNUP_REQUEST",
  USER_SIGNUP_SUCCESS: "@USER/USER_SIGNUP_SUCCESS",
  USER_SIGNUP_FAILED: "@USER/USER_SIGNUP_FAILED",
  GET_USER_PROFILE_REQUEST: "@USER/GET_USER_PROFILE_REQUEST",
  GET_USER_PROFILE_SUCCESS: "@USER/GET_USER_PROFILE_SUCCESS",
  GET_USER_PROFILE_FAILED: "@USER/GET_USER_PROFILE_FAILED",
  USER_PROFILE_UPDATE_REQUEST: "@USER/USER_PROFILE_UPDATE_REQUEST",
  USER_PROFILE_UPDATE_SUCCESS: "@USER/USER_PROFILE_UPDATE_SUCCESS",
  USER_PROFILE_UPDATE_FAILED: "@USER/USER_PROFILE_UPDATE_FAILED",
  USER_PROFILE_UPDATE_RESET: "@USER/USER_PROFILE_UPDATE_RESET",
  GET_USER_VERIFY_EMAIL_REQUEST: "@USER/GET_USER_VERIFY_EMAIL_REQUEST",
  GET_USER_VERIFY_EMAIL_SUCCESS: "@USER/GET_USER_VERIFY_EMAIL_SUCCESS",
  GET_USER_VERIFY_EMAIL_FAILED: "@USER/GET_USER_VERIFY_EMAIL_FAILED",
  POST_USER_SETTING_PASSWORD_REQUEST: "@USER/POST_USER_SETTING_PASSWORD_REQUEST",
  POST_USER_SETTING_PASSWORD_SUCCESS: "@USER/POST_USER_SETTING_PASSWORD_SUCCESS",
  POST_USER_SETTING_PASSWORD_FAILED: "@USER/POST_USER_SETTING_PASSWORD_FAILED"
};

export function postUserLoginRequest(payload) {
  return { type: actionTypes.POST_USER_LOGIN_REQUEST, payload };
}

export function postUserLoginSuccess(payload) {
  return { type: actionTypes.POST_USER_LOGIN_SUCCESS, payload };
}
export function postUserLoginFailed(payload) {
  return { type: actionTypes.POST_USER_LOGIN_FAILED, payload };
}

export function postUserForgotPasswordRequest(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_REQUEST, payload };
}

export function postUserForgotPasswordSuccess(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_SUCCESS, payload };
}

export function postUserForgotPasswordFailed(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_FAILED, payload };
}

export function postUserForgotPasswordCheckRequest(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_REQUEST, payload };
}

export function postUserForgotPasswordCheckSuccess(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_SUCCESS, payload };
}

export function postUserForgotPasswordCheckFailed(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_FAILED, payload };
}
export function postUserForgotPasswordChangeRequest(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_REQUEST, payload };
}

export function postUserForgotPasswordChangeSuccess(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_SUCCESS, payload };
}

export function postUserForgotPasswordChangeFailed(payload) {
  return { type: actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_FAILED, payload };
}

export function getUserForgotPasswordConfirm(payload) {
  return { type: actionTypes.GET_USER_FORGOT_PASSWORD_CONFIRM, payload };
}

export const userSignUpRequest = (payload) => {
  return { type: actionTypes.USER_SIGNUP_REQUEST, payload };
};

export const userSignUpSuccess = (payload) => {
  return { type: actionTypes.USER_SIGNUP_SUCCESS, payload };
};

export const userSignUpFailed = (payload) => {
  return { type: actionTypes.USER_SIGNUP_FAILED, payload };
};

export const getUserProfileRequest = () => {
  return { type: actionTypes.GET_USER_PROFILE_REQUEST };
};

export const getUserProfileSuccess = (payload) => {
  return { type: actionTypes.GET_USER_PROFILE_SUCCESS, payload };
};

export const getUserProfileFailed = (payload) => {
  return { type: actionTypes.GET_USER_PROFILE_FAILED, payload };
};

export const userProfileUpdateRequest = (payload) => {
  return { type: actionTypes.USER_PROFILE_UPDATE_REQUEST, payload };
};

export const userProfileUpdateSuccess = (payload) => {
  return { type: actionTypes.USER_PROFILE_UPDATE_SUCCESS, payload };
};

export const userProfileUpdateFailed = (payload) => {
  return { type: actionTypes.USER_PROFILE_UPDATE_FAILED, payload };
};

export const userProfileUpdateReset = (payload) => {
  return { type: actionTypes.USER_PROFILE_UPDATE_RESET, payload };
};

export const userVerifySuccess = (payload) => {
  return { type: actionTypes.USER_VERIFY_OTP_SUCCESS, payload };
};
export const userVerifyFailed = (payload) => {
  return { type: actionTypes.USER_VERIFY_OTP_FAILED, payload };
};
export const userVerifyReset = (payload) => {
  return { type: actionTypes.USER_VERIFY_OTP_RESET, payload };
};
export const getUserOrderHistoryRequest = (payload) => {
  return { type: actionTypes.GET_USER_ORDER_HISTORY_REQUEST, payload };
};

export const putUpdatePaymentMethodReset = (payload) => {
  return { type: actionTypes.PUT_UPDATE_PAYMENT_METHOD_RESET, payload };
};
export const getUserVerifyEmailRequest = (payload) => {
  return { type: actionTypes.GET_USER_VERIFY_EMAIL_REQUEST, payload };
};
export const getUserVerifyEmailSuccess = (payload) => {
  return { type: actionTypes.GET_USER_VERIFY_EMAIL_SUCCESS, payload };
};

export const getUserVerifyEmailFailed = (payload) => {
  return { type: actionTypes.GET_USER_VERIFY_EMAIL_FAILED, payload };
};

export const postUserSettingPasswordRequest = (payload) => {
  return { type: actionTypes.POST_USER_SETTING_PASSWORD_REQUEST, payload };
};

export const postUserSettingPasswordSuccess = (payload) => {
  return { type: actionTypes.POST_USER_SETTING_PASSWORD_SUCCESS, payload };
};

export const postUserSettingPasswordFailed = (payload) => {
  return { type: actionTypes.POST_USER_SETTING_PASSWORD_FAILED, payload };
};
