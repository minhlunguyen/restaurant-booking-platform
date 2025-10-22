export const actionTypes = {
  GET_LIST_FAVOURITE_REQUEST: "@USER/GET_LIST_FAVOURITE_REQUEST",
  GET_RESET_LIST_FAVOURITE_REQUEST: "@USER/GET_RESET_LIST_FAVOURITE_REQUEST",
  GET_RELOAD_LIST_FAVOURITE_REQUEST: "@USER/GET_RELOAD_LIST_FAVOURITE_REQUEST",
  GET_LIST_FAVOURITE_SUCCESS: "@USER/GET_LIST_FAVOURITE_SUCCESS",
  GET_LIST_FAVOURITE_FAILED: "@USER/GET_LIST_FAVOURITE_FAILED",
  POST_CREATE_FAVOURITE_REQUEST: "@USER/POST_CREATE_FAVOURITE_REQUEST",
  POST_CREATE_FAVOURITE_SUCCESS: "@USER/POST_CREATE_FAVOURITE_SUCCESS",
  POST_CREATE_FAVOURITE_FAILED: "@USER/POST_CREATE_FAVOURITE_FAILED",
  DELETE_FAVOURITE_REQUEST: "@USER/DELETE_FAVOURITE_REQUEST",
  DELETE_FAVOURITE_SUCCESS: "@USER/DELETE_FAVOURITE_SUCCESS",
  DELETE_FAVOURITE_FAILED: "@USER/DELETE_FAVOURITE_FAILED",
  DELETE_FAVOURITE_RESET: "@USER/DELETE_FAVOURITE_RESET"
};

export const getListFavouriteRequest = (payload) => {
  return { type: actionTypes.GET_LIST_FAVOURITE_REQUEST, payload };
};

export const getResetListFavouriteRequest = (payload) => {
  return { type: actionTypes.GET_RESET_LIST_FAVOURITE_REQUEST, payload };
};

export const getReloadListFavouriteRequest = (payload) => {
  return { type: actionTypes.GET_RELOAD_LIST_FAVOURITE_REQUEST, payload };
};

export const getListFavouriteSuccess = (payload) => {
  return { type: actionTypes.GET_LIST_FAVOURITE_SUCCESS, payload };
};

export const getListFavouriteFailed = (payload) => {
  return { type: actionTypes.GET_LIST_FAVOURITE_FAILED, payload };
};

export const postCreateFavouriteRequest = (payload) => {
  return { type: actionTypes.POST_CREATE_FAVOURITE_REQUEST, payload };
};

export const postCreateFavouriteSuccess = (payload) => {
  return { type: actionTypes.POST_CREATE_FAVOURITE_SUCCESS, payload };
};

export const postCreateFavouriteFailed = (payload) => {
  return { type: actionTypes.POST_CREATE_FAVOURITE_FAILED, payload };
};

export const deleteFavouriteRequest = (payload) => {
  return { type: actionTypes.DELETE_FAVOURITE_REQUEST, payload };
};

export const deleteFavouriteSuccess = (payload) => {
  return { type: actionTypes.DELETE_FAVOURITE_SUCCESS, payload };
};

export const deleteFavouriteFailed = (payload) => {
  return { type: actionTypes.DELETE_FAVOURITE_FAILED, payload };
};

export const deleteFavouriteReset = (payload) => {
  return { type: actionTypes.DELETE_FAVOURITE_RESET, payload };
};