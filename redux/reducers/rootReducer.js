import { combineReducers } from "redux";
import user from "./userReducer";
import reservation from "./reservationReducer";
import usageInfo from "./employeeUsageInfoReducer";
import reservationDetails from "./employeeReservationDetailsReducer";
import reservationChangeStatus from "./employeeReservationChangeStatusReducer";
import restaurant from "./restaurantReducer";
import search from "./searchReducer";
import favourite from "./favouriteReducer";
import questionnaire from "./questionnaireReducer";

const rootReducer = combineReducers({
  user,
  reservation,
  usageInfo,
  reservationDetails,
  reservationChangeStatus,
  restaurant,
  search,
  favourite,
  questionnaire
});

export default rootReducer;
