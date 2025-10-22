import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  getEmployeeReservationDetailsSuccess,
  getEmployeeReservationDetailsFailed
} from "../actions/employeeReservationDetailsAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";

export function* handleGetEmployeeReservationDetailsRequest(input) {
  try {
    const id = _get(input, 'payload.id', 'unknown');
    const result = yield call(request, `/reservation/${id}`, "get");
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getEmployeeReservationDetailsSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getEmployeeReservationDetailsFailed(err.data));
    }
  }
}

export default function* watchEmployeeReservationDetails() {
  yield takeLeading(actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_REQUEST, handleGetEmployeeReservationDetailsRequest);
}
