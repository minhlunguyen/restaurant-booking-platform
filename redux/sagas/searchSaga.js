import { put, takeLeading, call } from "redux-saga/effects";
import { actionTypes, getSearchRestaurantSuccess, getSearchRestaurantFailed } from "../actions/searchAction";
import request from "utils/api";
import _get from "lodash/get";
import helpers from "utils/helpers";

export function* handleGetSearchRestaurantRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, "/restaurant/search", "get", {}, { params: data });
    yield put(getSearchRestaurantSuccess(_get(result, "payload")));
  } catch (err) {
    if (err.data) {
      yield put(getSearchRestaurantFailed(err.data));
    }
  }
}

export default function* watchSearch() {
  yield takeLeading(actionTypes.GET_SEARCH_RESTAURANT_REQUEST, handleGetSearchRestaurantRequest);
}
