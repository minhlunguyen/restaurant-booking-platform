import { actionTypes } from "../actions/restaurantAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  restaurantDetail: {
    loading: false,
    data: {}
  },
  restaurantMenu: {
    loading: false,
    data: {}
  },
  restaurantCheckReservation: {
    loading: false,
    data: {}
  },
  restaurantList: {
    loading: false,
    isFinish: false,
    totalPage: 0,
    data: []
  },
  recommendDate: {
    loading: false,
    data: {}
  },
  restaurantAvailableTime: {
    loading: false,
    data: {}
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_RESTAURANT_DETAIL_REQUEST:
      state.restaurantDetail = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_DETAIL_SUCCESS:
      state.restaurantDetail = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_DETAIL_FAILED:
      state.restaurantDetail = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_DETAIL_RESET:
      state.restaurantDetail = {
        loading: false,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_MENU_REQUEST:
      state.restaurantMenu = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_MENU_SUCCESS:
      state.restaurantMenu = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_MENU_FAILED:
      state.restaurantMenu = {
        loading: false,
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_CHECK_RESERVATION_REQUEST:
      state.restaurantCheckReservation = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_CHECK_RESERVATION_SUCCESS:
      state.restaurantCheckReservation = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_CHECK_RESERVATION_FAILED:
      state.restaurantCheckReservation = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_CHECK_RESERVATION_RESET:
      state.restaurantCheckReservation = {
        loading: false,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_LIST_REQUEST:
      const listData = { ...state.restaurantList, loading: true };
      state.restaurantList = listData;
      return { ...state };
    case actionTypes.GET_RESTAURANT_LIST_SUCCESS:
      const newData = _get(action, "payload.data", []);
      const lastPage = _get(action, "payload.paginate.lastPage", 1);
      const page = _get(action, "payload.paginate.page", 1);
      const totalPage = _get(action, "payload.paginate.total", 0);
      state.restaurantList = {
        loading: false,
        isFinish: page >= lastPage,
        totalPage: totalPage,
        data: [...state.restaurantList.data, ...newData]
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_LIST_FAILED:
      state.restaurantList = {
        loading: false,
        isFinish: false,
        totalPage: 0,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.GET_RECOMMEND_DATE_REQUEST:
      state.recommendDate = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_RECOMMEND_DATE_SUCCESS:
      state.recommendDate = {
        loading: false,
        data: _get(action, "payload.data.recommendDate", {})
      };
      return { ...state };
    case actionTypes.GET_RECOMMEND_DATE_FAILED:
      state.recommendDate = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.GET_RESTAURANT_LIST_RESET:
      state.restaurantList = {
        loading: false,
        isFinish: false,
        totalPage: 0,
        data: []
      };
      return { ...state };
    case actionTypes.GET_AVAILABLE_TIME_REQUEST:
      state.restaurantAvailableTime = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_AVAILABLE_TIME_SUCCESS:
      state.restaurantAvailableTime = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.GET_AVAILABLE_TIME_FAILED:
      state.restaurantAvailableTime = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.GET_AVAILABLE_TIME_RESET:
      state.restaurantAvailableTime = {
        loading: true,
        data: {}
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
