import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  postUserLoginSuccess,
  postUserLoginFailed,
  postUserForgotPasswordSuccess,
  postUserForgotPasswordFailed,
  postUserForgotPasswordCheckSuccess,
  postUserForgotPasswordCheckFailed,
  postUserForgotPasswordChangeSuccess,
  postUserForgotPasswordChangeFailed,
  userSignUpSuccess,
  userSignUpFailed,
  getUserProfileSuccess,
  getUserProfileFailed,
  userProfileUpdateSuccess,
  userProfileUpdateFailed,
  userVerifySuccess,
  userVerifyFailed,
  getUserVerifyEmailSuccess,
  getUserVerifyEmailFailed,
  postUserSettingPasswordSuccess,
  postUserSettingPasswordFailed
} from "../actions/userAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import i18n from "i18n";

export function* handlePostUserLoginRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/login", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postUserLoginSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postUserLoginFailed(err.data));
    }
  }
}

export function* handlePostUserForgotPasswordRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/forgot-password", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postUserForgotPasswordSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postUserForgotPasswordFailed(err.data));
    }
  }
}

export function* handlePostUserForgotPasswordCheckRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/forgot-password-check", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postUserForgotPasswordCheckSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postUserForgotPasswordCheckFailed(err.data));
    }
  }
}
export function* handlePostUserForgotPasswordChangeRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/forgot-password-change", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postUserForgotPasswordChangeSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postUserForgotPasswordChangeFailed(err.data));
    }
  }
}
export function* handleUserSignUp(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/sign-up", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(userSignUpSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(userSignUpFailed(err.data));
    }
  }
}

export function* handleGetUserProfileRequest(input) {
  try {
    const result = yield call(request, "/view-profile", "get");
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getUserProfileSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getUserProfileFailed(err.data));
    }
  }
}

export function* handleUserProfileUpdate(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, "/update-profile", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(userProfileUpdateSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(userProfileUpdateFailed(err.data));
    }
  }
}

export function* handlePostSendInquiriesRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/inquiry", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postSendInquiriesSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postSendInquiriesFailed(err.data));
    }
  }
}
export function* handleUserSendOTP(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/send-smsauth", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(userSendSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(userSendFailed(err.data));
    }
  }
}
export function* handleUserVerifyOTP(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/verfify-smsauth", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(userVerifySuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(userVerifyFailed(err.data));
    }
  }
}
export function* handleGetUserOrderHistoryRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/mypage/orders", "get", {}, { params: data });
    if (!_isEmpty(result?.payload)) {
      yield put(getUserOrderHistorySuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getUserOrderHistoryFailed(err.data));
    }
  }
}

export function* handlePostCreatePaymentMethodRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/mypage/payment-method", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postCreatePaymentMethodSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postCreatePaymentMethodFailed(err.data));
    }
  }
}
export function* handlePutUpdatePaymentMethodRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/mypage/payment-method", "put", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(putUpdatePaymentMethodSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(putUpdatePaymentMethodFailed(err.data));
    }
  }
}
export function* handleGetUserPaymentMethodRequest(input) {
  try {
    const result = yield call(request, "/mypage/payment-methods", "get");
    yield put(getUserPaymentMethodSuccess(_get(result, "payload")));
  } catch (err) {
    if (err.data) {
      yield put(getUserPaymentMethodFailed(err.data));
    }
  }
}

export function* handleDeleteUserPaymentMethodRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/mypage/payment-method", "delete", null, { data });
    helpers.toastify(i18n.t("message.deletePaymentMethodSuccess"), "success");
    yield put(deleteUserPaymentMethodSuccess(_get(result, "payload")));
  } catch (err) {
    if (err.data) {
      helpers.toastify(err.response?.data || i18n.t("message.deletePaymentMethodFailed"), "error");
      yield put(deleteUserPaymentMethodFailed(err.data));
    }
  }
}

export function* handleGetUserVerifyEmailRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, "/verify", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getUserVerifyEmailSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getUserVerifyEmailFailed(err.data));
    }
  }
}

export function* handlePostUserSettingPassword(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/setting-password", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postUserSettingPasswordSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postUserSettingPasswordFailed(err.data));
    }
  }
}

export default function* watchUser() {
  yield takeLeading(actionTypes.USER_SIGNUP_REQUEST, handleUserSignUp);
  yield takeLeading(actionTypes.POST_USER_FORGOT_PASSWORD_REQUEST, handlePostUserForgotPasswordRequest);
  yield takeLeading(actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_REQUEST, handlePostUserForgotPasswordCheckRequest);
  yield takeLeading(actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_REQUEST, handlePostUserForgotPasswordChangeRequest);
  yield takeLeading(actionTypes.POST_USER_LOGIN_REQUEST, handlePostUserLoginRequest);
  yield takeLeading(actionTypes.GET_USER_PROFILE_REQUEST, handleGetUserProfileRequest);
  yield takeLeading(actionTypes.USER_PROFILE_UPDATE_REQUEST, handleUserProfileUpdate);
  yield takeLeading(actionTypes.GET_USER_VERIFY_EMAIL_REQUEST, handleGetUserVerifyEmailRequest);
  yield takeLeading(actionTypes.POST_USER_SETTING_PASSWORD_REQUEST, handlePostUserSettingPassword);
}
