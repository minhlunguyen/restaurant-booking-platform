import { actionTypes } from "../actions/userAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  userLogin: {
    loading: false,
    data: [],
    isLogin: false
  },
  userForgotPassword: {
    loading: false,
    email: "",
    data: []
  },
  userForgotPassWordCheck: {
    isLoaded: false,
    isCheckSuccess: false,
    data: []
  },
  userForgotPasswordChange: {
    loading: false,
    data: []
  },
  userSignUp: {
    loading: false,
    data: [],
    isRegisted: false
  },
  userVerifyEmail: {
    loading: false,
    isFinish: false,
    data: []
  },
  userProfile: {
    loading: false,
    data: [],
    updateSuccess: false,
    error: {}
  },
  userSettingPassword: {
    loading: false,
    data: []
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.POST_USER_LOGIN_REQUEST:
      state.userLogin = {
        loading: true,
        data: [],
        isLogin: false
      };
      return { ...state };
    case actionTypes.POST_USER_LOGIN_SUCCESS:
      state.userLogin = {
        loading: false,
        data: _get(action, "payload.data", []),
        isLogin: true
      };
      return { ...state };
    case actionTypes.POST_USER_LOGIN_FAILED:
      state.userLogin = {
        loading: false,
        data: _get(action, "payload", []),
        isLogin: false
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_REQUEST:
      state.userForgotPassword = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.POST_USER_FORGOT_PASSWORD_SUCCESS:
      state.userForgotPassword = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_FAILED:
      state.userForgotPassword = {
        loading: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.GET_USER_FORGOT_PASSWORD_CONFIRM:
      state.userForgotPassword = {
        loading: false,
        data: [],
        email: _get(action, "payload", "")
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_REQUEST:
      state.userForgotPassWordCheck = {
        isLoaded: false,
        isCheckSuccess: false,
        data: []
      };
      return { ...state };

    case actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_SUCCESS:
      state.userForgotPassWordCheck = {
        isLoaded: true,
        isCheckSuccess: true,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_CHECK_FAILED:
      state.userForgotPassWordCheck = {
        isLoaded: true,
        isCheckSuccess: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_REQUEST:
      state.userForgotPasswordChange = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_SUCCESS:
      state.userForgotPasswordChange = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_USER_FORGOT_PASSWORD_CHANGE_FAILED:
      state.userForgotPasswordChange = {
        loading: false,
      };
      return { ...state };
    case actionTypes.USER_SIGNUP_REQUEST:
      state.userSignUp = {
        loading: true,
        data: [],
        isRegisted: false
      };
      return { ...state };

    case actionTypes.USER_SIGNUP_SUCCESS:
      state.userSignUp = {
        loading: false,
        data: _get(action, "payload.data", []),
        isRegisted: true
      };
      return { ...state };

    case actionTypes.USER_SIGNUP_FAILED:
      state.userSignUp = {
        loading: false,
        data: _get(action, "payload", []),
        isRegisted: false
      };
      return { ...state };
    case actionTypes.GET_USER_PROFILE_REQUEST:
      state.userProfile = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.GET_USER_PROFILE_SUCCESS:
      state.userProfile = {
        loading: false,
        data: _get(action, "payload.data", []),
        updateSuccess: false
      };
      return { ...state };

    case actionTypes.GET_USER_PROFILE_FAILED:
      state.userProfile = {
        loading: false,
        error: _get(action, "payload.error", [])
      };
      return { ...state };
    case actionTypes.USER_PROFILE_UPDATE_REQUEST:
      state.userProfile = {
        loading: true,
        updateSuccess: false,
        error: {}
      };
      return { ...state };

    case actionTypes.USER_PROFILE_UPDATE_SUCCESS:
      state.userProfile = {
        loading: false,
        data: _get(action, "payload.data", []),
        updateSuccess: true,
        error: {}
      };
      return { ...state };

    case actionTypes.USER_PROFILE_UPDATE_FAILED:
      state.userProfile = {
        loading: false,
        error: _get(action, "payload.error", {}),
        updateSuccess: false
      };
      return { ...state };

    case actionTypes.USER_PROFILE_UPDATE_RESET:
      state.userProfile = {
        loading: false,
        data: [],
        error: {},
        updateSuccess: false
      };
      return { ...state };

    case actionTypes.GET_USER_VERIFY_EMAIL_REQUEST:
      state.userVerifyEmail = {
        loading: true,
        isFinish: false
      };
      return { ...state };

    case actionTypes.GET_USER_VERIFY_EMAIL_SUCCESS:
      state.userVerifyEmail = {
        loading: false,
        isFinish: true,
        data: _get(action, "payload.data", [])
      };
      return { ...state };

    case actionTypes.GET_USER_VERIFY_EMAIL_FAILED:
      state.userVerifyEmail = {
        loading: false,
        isFinish: true
      };
      return { ...state };
    case actionTypes.POST_USER_SETTING_PASSWORD_REQUEST:
      state.userSettingPassword = {
        loading: true,
        data: []
      };
      return { ...state };
    case actionTypes.POST_USER_SETTING_PASSWORD_SUCCESS:
      state.userSettingPassword = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_USER_SETTING_PASSWORD_FAILED:
      state.userSettingPassword = {
        loading: false
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
