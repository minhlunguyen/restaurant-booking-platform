import React, { useEffect, useState } from "react";
import BackgroundTop from "components/common/BackgroundTop";
import BookingFormStep1 from "components/booking/BookingFormStep1";
import Loading from "components/common/Loading";
import { BOOKING_STEP_1, HOME_PAGE, SIGN_IN_LINK } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Router, { useRouter } from "next/router";
import { getRestaurantDetailRequest, getAvailableTimeReset } from "redux/actions/restaurantAction";
import { useDispatch, useSelector } from "react-redux";
import { getVacantSeatGroupTypeReset } from "redux/actions/reservationAction";
import constants from "utils/constants";
import moment from "moment-timezone";
import { getRestaurantDetailReset } from "redux/actions/restaurantAction";

const BookingStep1Page = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [restaurantData, setRestaurantData] = useState(null);
  const [vacantData, setVacantData] = useState(null);
  const { restaurantId, seatType, visitingTime, visitingDate } = router.query;

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push(SIGN_IN_LINK);
    } else {
      setIsLoading(true);
      dispatch(getRestaurantDetailRequest({ id: restaurantId }));
      dispatch(getAvailableTimeReset());
    }
  }, [router.isReady, dispatch, restaurantId, visitingDate, visitingTime]);
  let { restaurantDetail } = useSelector((state) => state.restaurant);
  let { vacantSeatGroupType } = useSelector((state) => state.reservation);

  useEffect(() => {
    const entity = _get(restaurantDetail, "data", {});
    if (!_isEmpty(entity?._id)) {
      setIsLoading(false);
      setRestaurantData(entity);
    } else if (entity?.error) {
      dispatch(getRestaurantDetailReset());
      Router.push(HOME_PAGE);
    }
  }, [restaurantDetail, dispatch]);
  useEffect(() => {
    const entity = _get(vacantSeatGroupType, "data", {});
    if (entity?.error) {
      dispatch(getVacantSeatGroupTypeReset());
      Router.push(HOME_PAGE);
    } else if (entity) {
      setVacantData(entity);
    }
  }, [vacantSeatGroupType, dispatch]);
  useEffect(() => {
    if (!router.isReady) return;
    if (
      (visitingDate &&
        visitingTime &&
        moment(visitingDate + " " + visitingTime, constants.YEAR_MONTH_DATE_HOUR).isBefore(moment())) ||
      (seatType && !Object.keys(constants.SEAT_TYPE).includes(seatType))
    ) {
      window.location.href = BOOKING_STEP_1 + "?restaurantId=" + restaurantId;
    }
  }, [seatType, visitingTime, router.isReady, visitingDate, restaurantId]);
  const handleGoBack = () => {
    router.back();
  };

  return (
    <>
      <div className="container booking-page">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <div className="row">
            <div className="col-12 px-0">
              <BackgroundTop label="日時を選択" link={HOME_PAGE} />
            </div>
            <BookingFormStep1 {...router.query} vacantData={vacantData} offDay={restaurantData?.offDay} />
          </div>
        )}
      </div>
    </>
  );
};
export default BookingStep1Page;
