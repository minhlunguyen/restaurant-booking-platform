export const actionTypes = {
  GET_QUESTIONNAIRE_CHECK_RESERVATION_REQUEST: "@USER/GET_QUESTIONNAIRE_CHECK_RESERVATION_REQUEST",
  GET_QUESTIONNAIRE_CHECK_RESERVATION_SUCCESS: "@USER/GET_QUESTIONNAIRE_CHECK_RESERVATION_SUCCESS",
  GET_QUESTIONNAIRE_CHECK_RESERVATION_FAILED: "@USER/GET_QUESTIONNAIRE_CHECK_RESERVATION_FAILED",
  POST_CREATE_QUESTIONNAIRE_REQUEST: "@USER/POST_CREATE_QUESTIONNAIRE_REQUEST",
  POST_CREATE_QUESTIONNAIRE_SUCCESS: "@USER/POST_CREATE_QUESTIONNAIRE_SUCCESS",
  POST_CREATE_QUESTIONNAIRE_FAILED: "@USER/POST_CREATE_QUESTIONNAIRE_FAILED"
};

export const getQuestionnaireCheckReservationRequest = (payload) => {
  return { type: actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_REQUEST, payload };
};

export const getQuestionnaireCheckReservationSuccess = (payload) => {
  return { type: actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_SUCCESS, payload };
};

export const getQuestionnaireCheckReservationFailed = (payload) => {
  return { type: actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_FAILED, payload };
};

export const postCreateQuestionnaireRequest = (payload) => {
  return { type: actionTypes.POST_CREATE_QUESTIONNAIRE_REQUEST, payload };
};

export const postCreateQuestionnaireSuccess = (payload) => {
  return { type: actionTypes.POST_CREATE_QUESTIONNAIRE_SUCCESS, payload };
};

export const postCreateQuestionnaireFailed = (payload) => {
  return { type: actionTypes.POST_CREATE_QUESTIONNAIRE_FAILED, payload };
};