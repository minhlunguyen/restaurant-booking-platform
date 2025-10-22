import React, { useEffect, useState } from "react";
import BackgroundTop from "components/common/BackgroundTop";
import BookingFormStep3 from "components/booking/BookingFormStep3";
import Loading from "components/common/Loading";
import { BOOKING_STEP_2, HOME_PAGE, SIGN_IN_LINK } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _pick from "lodash/pick";
import helpers from "utils/helpers";
import Router, { useRouter } from "next/router";
import {
  getRestaurantCheckReservationRequest,
  getRestaurantCheckReservationReset
} from "redux/actions/restaurantAction";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment-timezone";
import constants from "utils/constants";

const BookingStep3Page = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const { restaurantId, numberOfVisitors, seatType, visitingTime, visitingDate, expiredBooking } = router.query;
  const [restaurantInfo, setRestaurantInfo] = useState({});

  useEffect(() => {
    if (!router.isReady) return;
    if (
      _isEmpty(restaurantId) ||
      _isEmpty(numberOfVisitors) ||
      _isEmpty(seatType) ||
      _isEmpty(visitingTime) ||
      _isEmpty(visitingDate) ||
      moment().unix() > expiredBooking ||
      !Object.keys(constants.SEAT_TYPE).includes(seatType)
    ) {
      Router.push(HOME_PAGE).then((r) =>
        helpers.toastify("予約のリンクが無効です。もう一度試してください。", "warning")
      );
    }
  }, [restaurantId, numberOfVisitors, seatType, visitingTime, router.isReady, visitingDate, expiredBooking]);
  useEffect(() => {
    if (!router.isReady) return;
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push(SIGN_IN_LINK);
    } else {
      setIsLoading(true);
      const data = _pick(router.query, [
        "restaurantId",
        "numberOfVisitors",
        "seatType",
        "visitingTime",
        "visitingDate",
        "purpose",
        "seatId"
      ]);

      dispatch(getRestaurantCheckReservationRequest(data));
    }
  }, [router.isReady, dispatch, restaurantId, router.query]);
  let { restaurantCheckReservation } = useSelector((state) => state.restaurant);

  useEffect(() => {
    const entity = _get(restaurantCheckReservation, "data", {});
    if (!_isEmpty(entity?.employeeInfo)) {
      setRestaurantInfo(entity);
      setIsLoading(false);
    } else if (entity?.error) {
      dispatch(getRestaurantCheckReservationReset());
      Router.push(HOME_PAGE);
    }
  }, [restaurantCheckReservation, dispatch]);

  return (
    <>
      <div className="container booking-page">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <div className="row step-3">
            <div className="col-12 px-0">
              <BackgroundTop
                label="利用目的"
                link={BOOKING_STEP_2 + "/?" + new URLSearchParams(router?.query).toString()}
                replace={true}
              />
            </div>
            <BookingFormStep3 {...router.query} restaurantInfo={restaurantInfo} />
          </div>
        )}
      </div>
    </>
  );
};

export default BookingStep3Page;
