export const actionTypes = {
  GET_RESTAURANT_DETAIL_REQUEST: "@RESTAURANT/GET_RESTAURANT_DETAIL_REQUEST",
  GET_RESTAURANT_DETAIL_SUCCESS: "@RESTAURANT/GET_RESTAURANT_DETAIL_SUCCESS",
  GET_RESTAURANT_DETAIL_FAILED: "@RESTAURANT/GET_RESTAURANT_DETAIL_FAILED",
  GET_RESTAURANT_DETAIL_RESET: "@RESTAURANT/GET_RESTAURANT_DETAIL_RESET",
  GET_RESTAURANT_CHECK_RESERVATION_REQUEST: "@RESTAURANT/GET_RESTAURANT_CHECK_RESERVATION_REQUEST",
  GET_RESTAURANT_CHECK_RESERVATION_SUCCESS: "@RESTAURANT/GET_RESTAURANT_CHECK_RESERVATION_SUCCESS",
  GET_RESTAURANT_CHECK_RESERVATION_FAILED: "@RESTAURANT/GET_RESTAURANT_CHECK_RESERVATION_FAILED",
  GET_RESTAURANT_CHECK_RESERVATION_RESET: "@RESTAURANT/GET_RESTAURANT_CHECK_RESERVATION_RESET",
  GET_RESTAURANT_MENU_REQUEST: "@RESTAURANT/GET_RESTAURANT_MENU_REQUEST",
  GET_RESTAURANT_MENU_SUCCESS: "@RESTAURANT/GET_RESTAURANT_MENU_SUCCESS",
  GET_RESTAURANT_MENU_FAILED: "@RESTAURANT/GET_RESTAURANT_MENU_FAILED",
  GET_RESTAURANT_LIST_REQUEST: "@RESTAURANT/GET_RESTAURANT_LIST_REQUEST",
  GET_RESTAURANT_LIST_SUCCESS: "@RESTAURANT/GET_RESTAURANT_LIST_SUCCESS",
  GET_RESTAURANT_LIST_FAILED: "@RESTAURANT/GET_RESTAURANT_LIST_FAILED",
  GET_RECOMMEND_DATE_REQUEST: "@RESTAURANT/GET_RECOMMEND_DATE_REQUEST",
  GET_RECOMMEND_DATE_SUCCESS: "@RESTAURANT/GET_RECOMMEND_DATE_SUCCESS",
  GET_RECOMMEND_DATE_FAILED: "@RESTAURANT/GET_RECOMMEND_DATE_FAILED",
  GET_AVAILABLE_TIME_REQUEST: "@RESTAURANT/GET_AVAILABLE_TIME_REQUEST",
  GET_AVAILABLE_TIME_SUCCESS: "@RESTAURANT/GET_AVAILABLE_TIME_SUCCESS",
  GET_AVAILABLE_TIME_FAILED: "@RESTAURANT/GET_AVAILABLE_TIME_FAILED",
  GET_AVAILABLE_TIME_RESET: "@RESTAURANT/GET_AVAILABLE_TIME_RESET",
  GET_RESTAURANT_LIST_RESET: "@RESTAURANT/GET_RESTAURANT_LIST_RESET"
};

export const getRestaurantDetailRequest = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_DETAIL_REQUEST, payload };
};

export const getRestaurantDetailSuccess = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_DETAIL_SUCCESS, payload };
};

export const getRestaurantDetailFailed = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_DETAIL_FAILED, payload };
};

export const getRestaurantDetailReset = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_DETAIL_RESET, payload };
};

export const getRestaurantMenuRequest = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_MENU_REQUEST, payload };
};

export const getRestaurantMenuSuccess = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_MENU_SUCCESS, payload };
};

export const getRestaurantMenuFailed = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_MENU_FAILED, payload };
};

export const getRestaurantCheckReservationRequest = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_CHECK_RESERVATION_REQUEST, payload };
};
export const getRestaurantCheckReservationSuccess = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_CHECK_RESERVATION_SUCCESS, payload };
};
export const getRestaurantCheckReservationFailed = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_CHECK_RESERVATION_FAILED, payload };
};
export const getRestaurantCheckReservationReset = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_CHECK_RESERVATION_RESET, payload };
};
export const getRestaurantListRequest = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_LIST_REQUEST, payload };
};
export const getRestaurantListSuccess = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_LIST_SUCCESS, payload };
};
export const getRestaurantListFailed = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_LIST_FAILED, payload };
};

export const getRecommendDateRequest = (payload) => {
  return { type: actionTypes.GET_RECOMMEND_DATE_REQUEST, payload };
};
export const getRecommendDateSuccess = (payload) => {
  return { type: actionTypes.GET_RECOMMEND_DATE_SUCCESS, payload };
};
export const getRecommendDateFailed = (payload) => {
  return { type: actionTypes.GET_RECOMMEND_DATE_FAILED, payload };
};
export const getRestaurantListReset = (payload) => {
  return { type: actionTypes.GET_RESTAURANT_LIST_RESET, payload };
};

export const getAvailableTimeRequest = (payload) => {
  return { type: actionTypes.GET_AVAILABLE_TIME_REQUEST, payload };
};
export const getAvailableTimeSuccess = (payload) => {
  return { type: actionTypes.GET_AVAILABLE_TIME_SUCCESS, payload };
};
export const getAvailableTimeFailed = (payload) => {
  return { type: actionTypes.GET_AVAILABLE_TIME_FAILED, payload };
};
export const getAvailableTimeReset = (payload) => {
  return { type: actionTypes.GET_AVAILABLE_TIME_RESET, payload };
};
