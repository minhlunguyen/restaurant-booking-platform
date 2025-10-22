export const actionTypes = {
  GET_EMPLOYEE_RESERVATION_DETAIL_REQUEST: "@EMPLOYEE/GET_EMPLOYEE_RESERVATION_DETAIL_REQUEST",
  GET_EMPLOYEE_RESERVATION_DETAIL_SUCCESS: "@EMPLOYEE/GET_EMPLOYEE_RESERVATION_DETAIL_SUCCESS",
  GET_EMPLOYEE_RESERVATION_DETAIL_FAILED: "@EMPLOYEE/GET_EMPLOYEE_RESERVATION_DETAIL_FAILED",
};

export const getEmployeeReservationDetailsRequest = (payload) => {
  return { type: actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_REQUEST, payload };
};

export const getEmployeeReservationDetailsSuccess = (payload) => {
  return { type: actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_SUCCESS, payload };
};

export const getEmployeeReservationDetailsFailed = (payload) => {
  return { type: actionTypes.GET_EMPLOYEE_RESERVATION_DETAIL_FAILED, payload };
};
