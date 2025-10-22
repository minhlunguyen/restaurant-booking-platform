import { all } from "redux-saga/effects";
import watchUser from "./userSaga";
import watchReservation from "./reservationSaga";
import watchUsageInfo from "./employeeUsageInfoSaga";
import watchEmployeeReservationDetails from "./employeeReservationDetailsSaga";
import watchEmployeeReservationChangeStatus from "./employeeReservationChangeStatusSaga";
import watchRestaurant from "./restaurantSaga";
import watchSearch from "./searchSaga";
import watchFavourite from "./favouriteSaga";
import watchQuestionnaire from "./questionnaireSaga";

export default function* rootSaga() {
  yield all([
    watchUser(),
    watchReservation(),
    watchUsageInfo(),
    watchEmployeeReservationDetails(),
    watchEmployeeReservationChangeStatus(),
    watchRestaurant(),
    watchSearch(),
    watchFavourite(),
    watchQuestionnaire()
  ]);
}
