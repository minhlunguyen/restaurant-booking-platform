import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  getRestaurantDetailSuccess,
  getRestaurantDetailFailed,
  getRestaurantMenuSuccess,
  getRestaurantMenuFailed,
  getRestaurantCheckReservationSuccess,
  getRestaurantCheckReservationFailed,
  getRestaurantListSuccess,
  getRestaurantListFailed,
  getRecommendDateSuccess,
  getRecommendDateFailed,
  getAvailableTimeSuccess,
  getAvailableTimeFailed
} from "../actions/restaurantAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import moment from "moment-timezone";
import constants from "utils/constants";

export function* handleGetRestaurantRequest(input) {
  try {
    const id = _get(input, 'payload.id', 'unknown');
    const result = yield call(request, `/restaurant/${id}`, "get");
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getRestaurantDetailSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getRestaurantDetailFailed(err.data));
    }
  }
}
export function* handleGetRestaurantMenuRequest(input) {
  try {
    const id = _get(input, 'payload.id', null);
    const result = yield call(request, `/restaurant-menu/${id}`, "get");
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getRestaurantMenuSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getRestaurantMenuFailed(err.data));
    }
  }
}
export function* handleGetRestaurantCheckReservationRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, `/restaurant-check-reservation/${data.restaurantId}`, "get", {}, { params: data });
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getRestaurantCheckReservationSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getRestaurantCheckReservationFailed(err.data));
    }
  }
}
export function* handleGetRestaurantListRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, '/restaurant/lists', "get", {}, { params: data });
    if (!_isEmpty(result?.payload?.paginate)) {
      yield put(getRestaurantListSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getRestaurantListFailed(err.data));
    }
  }
}

export function* handleGetRecommendDateRequest(input) {
  try {
    const id = _get(input, 'payload.id', 'unknown');
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, `/recommend/${id}`, "get", {}, { params: data });
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getRecommendDateSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getRecommendDateFailed(err.data));
    }
  }
}

export function* handleGetAvailableTimeRequest(input) {
  try {
    const payload = _get(input, "payload", {});
    const restaurantId = payload.id;
    delete payload.id;
    const data = helpers.deepCloneObject(payload);
    data.date = moment(data.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME);
    data.dateUTC = helpers.convertToUTCZero(
      moment(data.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE),
      constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME
    );

    const result = yield call(request, `/booking-time-available/${restaurantId}`, "get", {}, { params: data });
    if (!_isEmpty(result?.payload?.data)) {
      yield put(getAvailableTimeSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(getAvailableTimeFailed(err.data));
    }
  }
}

export default function* watchRestaurant() {
  yield takeLeading(actionTypes.GET_RESTAURANT_DETAIL_REQUEST, handleGetRestaurantRequest);
  yield takeLeading(actionTypes.GET_RESTAURANT_MENU_REQUEST, handleGetRestaurantMenuRequest);
  yield takeLeading(actionTypes.GET_RESTAURANT_CHECK_RESERVATION_REQUEST, handleGetRestaurantCheckReservationRequest);
  yield takeLeading(actionTypes.GET_RESTAURANT_LIST_REQUEST, handleGetRestaurantListRequest);
  yield takeLeading(actionTypes.GET_RECOMMEND_DATE_REQUEST, handleGetRecommendDateRequest);
  yield takeLeading(actionTypes.GET_AVAILABLE_TIME_REQUEST, handleGetAvailableTimeRequest);
}
