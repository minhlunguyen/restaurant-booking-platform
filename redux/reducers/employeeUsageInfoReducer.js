import { actionTypes } from "../actions/employeeUsageInfoAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  usageInfoList: {
    loading: false,
    isFinish: false,
    data: [],
    pagination: {}
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_USAGE_INFO_LIST_REQUEST:
      const usageInfoList = { ...state.usageInfoList, data: [], loading: true, pagination: {} };
      state.usageInfoList = usageInfoList;
      return { ...state };
    case actionTypes.GET_USAGE_INFO_LIST_SUCCESS:
      const lastPage = _get(action, "payload.pagination.lastPage", 1);
      const page = _get(action, "payload.pagination.page", 1);
      state.usageInfoList = {
        loading: false,
        isFinish: page >= lastPage,
        data: _get(action, "payload.data", []),
        pagination: _get(action, "payload.pagination", {})
      };
      return { ...state };
    case actionTypes.GET_USAGE_INFO_LIST_FAILED:
      state.usageInfoList = {
        loading: false,
        isFinish: false,
        data: _get(action, "payload", []),
        pagination: _get(action, "payload.pagination", {})
      };
      return { ...state };
    case actionTypes.GET_USAGE_INFO_LIST_RESET:
      state.usageInfoList = {
        loading: false,
        isFinish: false,
        data: [],
        pagination: {}
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
