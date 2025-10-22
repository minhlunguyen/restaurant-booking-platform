import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  getQuestionnaireCheckReservationSuccess,
  getQuestionnaireCheckReservationFailed,
  postCreateQuestionnaireSuccess,
  postCreateQuestionnaireFailed
} from "../actions/questionnaireAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";

export function* handleGetQuestionnaireCheckReservationRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, "/questionnaire/check-reservation", "get", {}, { params: data });
    yield put(getQuestionnaireCheckReservationSuccess(_get(result, "payload")));
  } catch (err) {
    if (err.data) {
      yield put(getQuestionnaireCheckReservationFailed(err.data));
    }
  }
}

export function* handlePostCreateQuestionnaireRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/questionnaire", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postCreateQuestionnaireSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postCreateQuestionnaireFailed(err.data));
    }
  }
}

export default function* watchQuestionnaire() {
  yield takeLeading(actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_REQUEST, handleGetQuestionnaireCheckReservationRequest);
  yield takeLeading(actionTypes.POST_CREATE_QUESTIONNAIRE_REQUEST, handlePostCreateQuestionnaireRequest);
}
