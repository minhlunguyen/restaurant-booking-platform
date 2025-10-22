import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  putEmployeeReservationChangeCancelledStatusFailed, putEmployeeReservationChangeCancelledStatusSuccess
} from "../actions/employeeReservationChangeStatusAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";

export function* handlePutEmployeeReservationChangeCancelledStatusRequest(input) {
  try {
    // Run update status
    const id = _get(input, 'payload.id', 'unknown');
    const result = yield call(request, `/reservation/change-cancel-status/${id}`, "put");
    if (!_isEmpty(result?.payload?.data)) {
      // Load detail again
      const result = yield call(request, `/reservation/${id}`, "get");
      if (!_isEmpty(result?.payload?.data)) {
        yield put(putEmployeeReservationChangeCancelledStatusSuccess(_get(result, "payload")));
      }
    }
  } catch (err) {
    if (err.data) {
      yield put(putEmployeeReservationChangeCancelledStatusFailed(err.data));
    }
  }
}

export default function* watchEmployeeReservationChangeStatus() {
  yield takeLeading(actionTypes.PUT_EMPLOYEE_RESERVATION_CHANGE_CANCELLED_STATUS_REQUEST, handlePutEmployeeReservationChangeCancelledStatusRequest);
}
