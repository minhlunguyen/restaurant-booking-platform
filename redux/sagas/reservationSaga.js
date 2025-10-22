import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  getLatestReservationSuccess,
  getLatestReservationFailed,
  postCreateReservationSuccess,
  postCreateReservationFailed,
  getVacantSeatGroupTypeSuccess,
  getVacantSeatGroupTypeFailed
} from "../actions/reservationAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import moment from "moment-timezone";
import constants from "utils/constants";

export function* handleGetLatestReservationRequest(input) {
  try {
    const data = {
      date: helpers.convertToUTCZero(
          moment().startOf('day').format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE),
          constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME
      ),
      time: moment().format('HH:mm')
    }
    const result = yield call(request, "/reservation/latest-reservation", "get", {}, {params: data});
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getLatestReservationSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getLatestReservationFailed(err.data));
    }
  }
}

export function* handlePostCreateReservationRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/reservation", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postCreateReservationSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postCreateReservationFailed(err.data));
    }
  }
}
export function* handleGetVacantSeatGroupTypeRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    data.date = moment(data.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME);
    data.dateUTC = helpers.convertToUTCZero(
      moment(data.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE),
      constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME
    );

    const result = yield call(request, "/vacant-seat/group-seat-type", "get", {}, { params: data });
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getVacantSeatGroupTypeSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getVacantSeatGroupTypeFailed(err.data));
    }
  }
}
export default function* watchReservation() {
  yield takeLeading(actionTypes.GET_LATEST_RESERVATION_REQUEST, handleGetLatestReservationRequest);
  yield takeLeading(actionTypes.POST_CREATE_RESERVATION_REQUEST, handlePostCreateReservationRequest);
  yield takeLeading(actionTypes.GET_VACANT_SEAT_GROUP_TYPE_REQUEST, handleGetVacantSeatGroupTypeRequest);
}
