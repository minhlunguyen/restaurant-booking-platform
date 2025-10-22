import { actionTypes } from "../actions/reservationAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  latestReservation: {
    loading: false,
    data: []
  },
  createReservation: {
    loading: false,
    data: []
  },
  vacantSeatGroupType: {
    loading: false,
    data: []
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_LATEST_RESERVATION_REQUEST:
      state.latestReservation = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.GET_LATEST_RESERVATION_SUCCESS:
      state.latestReservation = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.GET_LATEST_RESERVATION_FAILED:
      state.latestReservation = {
        loading: true,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.POST_CREATE_RESERVATION_REQUEST:
      state.createReservation = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.POST_CREATE_RESERVATION_SUCCESS:
      state.createReservation = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_CREATE_RESERVATION_FAILED:
      state.createReservation = {
        loading: true,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.GET_VACANT_SEAT_GROUP_TYPE_REQUEST:
      state.vacantSeatGroupType = {
        loading: true,
        data: []
      };
      return { ...state };
    case actionTypes.GET_VACANT_SEAT_GROUP_TYPE_SUCCESS:
      state.vacantSeatGroupType = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.GET_VACANT_SEAT_GROUP_TYPE_FAILED:
      state.vacantSeatGroupType = {
        loading: true,
        data: _get(action, "payload", [])
      };
      return { ...state };
    case actionTypes.GET_VACANT_SEAT_GROUP_TYPE_RESET:
      state.vacantSeatGroupType = {
        loading: true,
        data: {}
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
