import { actionTypes } from "../actions/employeeReservationChangeStatusAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  employeeReservationChangeStatus: {
    loading: false,
    data: {}
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.PUT_EMPLOYEE_RESERVATION_CHANGE_CANCELLED_STATUS_REQUEST:
      state.employeeReservationChangeStatus = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.PUT_EMPLOYEE_RESERVATION_CHANGE_CANCELLED_STATUS_SUCCESS:
      state.employeeReservationChangeStatus = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.PUT_EMPLOYEE_RESERVATION_CHANGE_CANCELLED_STATUS_FAILED:
      state.employeeReservationChangeStatus = {
        loading: false,
        data: _get(action, "payload.data", {})
      };
      return { ...state };
    case actionTypes.PUT_EMPLOYEE_RESERVATION_CHANGE_CANCELLED_STATUS_RESET:
      state.employeeReservationChangeStatus = {
        loading: false,
        data: {}
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
