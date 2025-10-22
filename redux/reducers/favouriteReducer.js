import { actionTypes } from "../actions/favouriteAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  listFavourite: {
    loading: false,
    isFinish: false,
    data: []
  },
  createFavourite: {
    loading: false,
    data: []
  },
  deleteFavourite: {
    loading: false,
    data: []
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_LIST_FAVOURITE_REQUEST:
      const listData = { ...state.listFavourite, loading: true };
      state.listFavourite = listData;
      return { ...state };
    case actionTypes.GET_RESET_LIST_FAVOURITE_REQUEST:
      state.listFavourite = {
        loading: false,
        isFinish: false,
        data: []
      };
      return { ...state };
    case actionTypes.GET_RELOAD_LIST_FAVOURITE_REQUEST:
      state.listFavourite = {
        loading: true,
        data: []
      };
      return { ...state };
    case actionTypes.GET_LIST_FAVOURITE_SUCCESS:
      const newData = _get(action, "payload.data", []);
      const lastPage = _get(action, "payload.pagination.lastPage", 1);
      const page = _get(action, "payload.pagination.page", 1);
      state.listFavourite = {
        loading: false,
        isFinish: page >= lastPage,
        data: [...state.listFavourite.data, ...newData]
      };
      return { ...state };
    case actionTypes.GET_LIST_FAVOURITE_FAILED:
      state.listFavourite = {
        loading: false,
        isFinish: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.POST_CREATE_FAVOURITE_REQUEST:
      state.createFavourite = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.POST_CREATE_FAVOURITE_SUCCESS:
      state.createFavourite = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_CREATE_FAVOURITE_FAILED:
      state.createFavourite = {
        loading: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.DELETE_FAVOURITE_REQUEST:
      state.deleteFavourite = {
        loading: true,
        data: []
      };
      return { ...state };
    case actionTypes.DELETE_FAVOURITE_SUCCESS:
      state.deleteFavourite = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.DELETE_FAVOURITE_FAILED:
      state.deleteFavourite = {
        loading: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.DELETE_FAVOURITE_RESET:
      state.deleteFavourite = {
        loading: false,
        data: []
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
