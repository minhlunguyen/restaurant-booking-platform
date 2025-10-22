import { put, takeLeading, call } from "redux-saga/effects";
import {
  actionTypes,
  getListFavouriteSuccess,
  getListFavouriteFailed,
  postCreateFavouriteSuccess,
  postCreateFavouriteFailed,
  deleteFavouriteSuccess,
  deleteFavouriteFailed
} from "../actions/favouriteAction";
import request from "utils/api";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";

export function* handleGetListFavouriteRequest(input) {
  try {
    const data = helpers.deepCloneObject(_get(input, "payload", {}));
    const result = yield call(request, "/favourites", "get", {}, { params: data });
    yield put(getListFavouriteSuccess(_get(result, "payload")));
  } catch (err) {
    if (err.data) {
      yield put(getListFavouriteFailed(err.data));
    }
  }
}

export function* handlePostCreateFavouriteRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  try {
    const result = yield call(request, "/favourite", "post", data);
    if (!_isEmpty(result?.payload?.data)) {
      yield put(postCreateFavouriteSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(postCreateFavouriteFailed(err.data));
    }
  }
}

export function* handleDeleteFavouriteRequest(input) {
  const data = helpers.deepCloneObject(_get(input, "payload", {}));
  const id = data.id;
  try {
    const result = yield call(request, `/favourite/${id}`, "delete");
    if (!_isEmpty(result?.payload?.data)) {
      yield put(deleteFavouriteSuccess(_get(result, "payload")));
    }
  } catch (err) {
    if (err.data) {
      yield put(deleteFavouriteFailed(err.data));
    }
  }
}

export default function* watchFavourite() {
  yield takeLeading(actionTypes.GET_LIST_FAVOURITE_REQUEST, handleGetListFavouriteRequest);
  yield takeLeading(actionTypes.GET_RELOAD_LIST_FAVOURITE_REQUEST, handleGetListFavouriteRequest);
  yield takeLeading(actionTypes.POST_CREATE_FAVOURITE_REQUEST, handlePostCreateFavouriteRequest);
  yield takeLeading(actionTypes.DELETE_FAVOURITE_REQUEST, handleDeleteFavouriteRequest);
}
