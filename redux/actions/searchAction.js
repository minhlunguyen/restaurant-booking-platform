export const actionTypes = {
  GET_SEARCH_RESTAURANT_REQUEST: "@USER/GET_SEARCH_RESTAURANT_REQUEST",
  GET_SEARCH_RESTAURANT_SUCCESS: "@USER/GET_SEARCH_RESTAURANT_SUCCESS",
  GET_SEARCH_RESTAURANT_FAILED: "@USER/GET_SEARCH_RESTAURANT_FAILED"
};

export const getSearchRestaurantRequest = (payload) => {
  return { type: actionTypes.GET_SEARCH_RESTAURANT_REQUEST, payload };
};

export const getSearchRestaurantSuccess = (payload) => {
  return { type: actionTypes.GET_SEARCH_RESTAURANT_SUCCESS, payload };
};

export const getSearchRestaurantFailed = (payload) => {
  return { type: actionTypes.GET_SEARCH_RESTAURANT_FAILED, payload };
};
