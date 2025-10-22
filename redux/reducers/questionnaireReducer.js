import { actionTypes } from "../actions/questionnaireAction";
import { HYDRATE } from "next-redux-wrapper";
import _get from "lodash/get";

const initialState = {
  createQuestionnaire: {
    loading: false,
    data: {}
  },
  questionnaireCheckReservation: {
    loading: false,
    data: {}
  }
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case HYDRATE: {
      return { ...state, ...action.payload };
    }
    case actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_REQUEST:
      state.questionnaireCheckReservation = {
        loading: true,
        data: {}
      };
      return { ...state };
    case actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_SUCCESS:
      state.questionnaireCheckReservation = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.GET_QUESTIONNAIRE_CHECK_RESERVATION_FAILED:
      state.questionnaireCheckReservation = {
        loading: false,
        data: _get(action, "payload", {})
      };
      return { ...state };
    case actionTypes.POST_CREATE_QUESTIONNAIRE_REQUEST:
      state.createQuestionnaire = {
        loading: true,
        data: []
      };
      return { ...state };

    case actionTypes.POST_CREATE_QUESTIONNAIRE_SUCCESS:
      state.createQuestionnaire = {
        loading: false,
        data: _get(action, "payload.data", [])
      };
      return { ...state };
    case actionTypes.POST_CREATE_QUESTIONNAIRE_FAILED:
      state.createQuestionnaire = {
        loading: false,
        data: _get(action, "payload", [])
      };
      return { ...state };
    default:
      return state;
  }
}

export default reducer;
