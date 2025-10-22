import { actionTypes } from "../actions/employeeReservationDetailsAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  employeeReservationDetails: {
    loading: false,
    data: {}
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_REQUEST:
      state.employeeReservationDetails = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_SUCCESS:
      state.employeeReservationDetails = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_FAILED:
      state.employeeReservationDetails = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
