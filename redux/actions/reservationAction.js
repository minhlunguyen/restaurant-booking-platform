export const actionTypes = {
  GET_LATEST_RESERVATION_REQUEST: "@RESERVATION/GET_LATEST_RESERVATION_REQUEST",
  GET_LATEST_RESERVATION_SUCCESS: "@RESERVATION/GET_LATEST_RESERVATION_SUCCESS",
  GET_LATEST_RESERVATION_FAILED: "@RESERVATION/GET_LATEST_RESERVATION_FAILED",
  POST_CREATE_RESERVATION_REQUEST: "@RESERVATION/POST_CREATE_RESERVATION_REQUEST",
  POST_CREATE_RESERVATION_SUCCESS: "@RESERVATION/POST_CREATE_RESERVATION_SUCCESS",
  POST_CREATE_RESERVATION_FAILED: "@RESERVATION/POST_CREATE_RESERVATION_FAILED",
  GET_VACANT_SEAT_GROUP_TYPE_REQUEST: "@RESERVATION/GET_VACANT_SEAT_GROUP_TYPE_REQUEST",
  GET_VACANT_SEAT_GROUP_TYPE_SUCCESS: "@RESERVATION/GET_VACANT_SEAT_GROUP_TYPE_SUCCESS",
  GET_VACANT_SEAT_GROUP_TYPE_FAILED: "@RESERVATION/GET_VACANT_SEAT_GROUP_TYPE_FAILED",
  GET_VACANT_SEAT_GROUP_TYPE_RESET: "@RESERVATION/GET_VACANT_SEAT_GROUP_TYPE_RESET",
};

export const getLatestReservationRequest = (payload) => {
  return { type: actionTypes.GET_LATEST_RESERVATION_REQUEST, payload };
};

export const getLatestReservationSuccess = (payload) => {
  return { type: actionTypes.GET_LATEST_RESERVATION_SUCCESS, payload };
};

export const getLatestReservationFailed = (payload) => {
  return { type: actionTypes.GET_LATEST_RESERVATION_FAILED, payload };
};

export const postCreateReservationRequest = (payload) => {
  return { type: actionTypes.POST_CREATE_RESERVATION_REQUEST, payload };
};

export const postCreateReservationSuccess = (payload) => {
  return { type: actionTypes.POST_CREATE_RESERVATION_SUCCESS, payload };
};

export const postCreateReservationFailed = (payload) => {
  return { type: actionTypes.POST_CREATE_RESERVATION_FAILED, payload };
};
export const getVacantSeatGroupTypeRequest = (payload) => {
  return {type: actionTypes.GET_VACANT_SEAT_GROUP_TYPE_REQUEST, payload};
};

export const getVacantSeatGroupTypeSuccess = (payload) => {
  return {type: actionTypes.GET_VACANT_SEAT_GROUP_TYPE_SUCCESS, payload};
};

export const getVacantSeatGroupTypeFailed = (payload) => {
  return {type: actionTypes.GET_VACANT_SEAT_GROUP_TYPE_FAILED, payload};
};
export const getVacantSeatGroupTypeReset = (payload) => {
  return {type: actionTypes.GET_VACANT_SEAT_GROUP_TYPE_RESET, payload};
};