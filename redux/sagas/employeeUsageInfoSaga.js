import { put, takeLeading, call } from "redux-saga/effects";
import { actionTypes, getUsageInfoListSuccess, getUsageInfoListFailed } from "../actions/employeeUsageInfoAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import constants from "utils/constants";

export function* handleGetUsageInfoListRequest(input) {
  try {
    const status = _get(input, "payload.status", constants.RESERVATION_STATUS_KEYWORD.Reserved);
    const limit = _get(input, "payload.limit", constants.PAGINATION_DEFAULT.RESERVATION.LIMIT);
    const page = _get(input, "payload.page", constants.PAGINATION_DEFAULT.RESERVATION.PAGE);
    const result = yield call(request, `/usage-info/${status}?limit=${limit}&page=${page}`, "get");
    if (!_isEmpty(result?.payload)) {
      yield put(getUsageInfoListSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getUsageInfoListFailed(err.data));
    }
  }
}

export default function* watchUsageInfo() {
  yield takeLeading(actionTypes.GET_USAGE_INFO_LIST_REQUEST, handleGetUsageInfoListRequest);
}
