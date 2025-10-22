import { actionTypes } from "../actions/searchAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  searchRestaurant: {
    loading: false,
    isFinish: false,
    totalPage: 0,
    data: []
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_SEARCH_RESTAURANT_REQUEST:
      const listData = { ...state.searchRestaurant, loading: true };
      state.searchRestaurant = listData;
      return { ...state };

    case actionTypes.GET_SEARCH_RESTAURANT_SUCCESS:
      const newData = _get(action, "payload.data", []);
      const lastPage = _get(action, "payload.paginate.lastPage", 1);
      const page = _get(action, "payload.paginate.page", 1);
      const totalPage = _get(action, "payload.paginate.total", 0);
      state.searchRestaurant = {
        loading: false,
        isFinish: page >= lastPage,
        totalPage: totalPage,
        data: [...state.searchRestaurant.data, ...newData]
      };
      return { ...state };
    case actionTypes.GET_SEARCH_RESTAURANT_FAILED:
      state.searchRestaurant = {
        loading: false,
        isFinish: false,
        totalPage: 0,
        data: _get(action, "payload", [])
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
