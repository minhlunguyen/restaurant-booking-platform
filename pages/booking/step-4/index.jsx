import React, { useEffect, useState } from "react";
import BackgroundTop from "components/common/BackgroundTop";
import BookingModalSuccess from "components/booking/BookingModalSuccess";
import BookingEditUserProfile from "components/booking/BookingEditUserProfile";
import BookingMenuItemEdit from "components/booking/BookingMenuItemEdit";
import BookingPaymentInfo from "components/booking/BookingPaymentInfo";
import BookingRestaurantInfo from "components/booking/BookingRestaurantInfo";
import Loading from "components/common/Loading";
import { HOME_PAGE, BOOKING_STEP_3, SIGN_IN_LINK } from "config/AllLink";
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
import { postCreateReservationRequest } from "redux/actions/reservationAction";
import ButtonSubmit from "components/common/ButtonSubmit";
import BookingStepActive from "components/booking/BookingStepActive";

const BookingStep4Page = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingSubmit, setIsLoadingSubmit] = useState(false);
  const {
    restaurantId,
    numberOfVisitors,
    seatType,
    visitingTime,
    visitingDate,
    paymentMethod,
    purposeMeal,
    ownParticipants,
    nameOtherCompany,
    otherParticipants,
    expiredBooking,
    purpose
  } = router.query;
  const [restaurantInfo, setRestaurantInfo] = useState({});
  const [courseInfo, setCourseInfo] = useState(null);
  const [show, setShow] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [reservationInfo, setReservationInfo] = useState(false);
  const [queryTemp, setQueryTemp] = useState(router.query);
  const [callBack, setCallBack] = useState(router.asPath);
  let rating = {
    voted: true,
    disableText: true,
    showCount: true,
    totalCount: helpers.numberPriceFormat(5, 1)
  };
  useEffect(() => {
    if (!router.isReady) return;
    if (
      _isEmpty(restaurantId) ||
      _isEmpty(numberOfVisitors) ||
      _isEmpty(seatType) ||
      _isEmpty(visitingTime) ||
      _isEmpty(visitingDate) ||
      _isEmpty(paymentMethod) ||
      moment().unix() > expiredBooking ||
      !Object.keys(constants.SEAT_TYPE).includes(seatType) ||
      !Object.keys(constants.PAYMENT_METHOD).includes(paymentMethod)
    ) {
      Router.push(HOME_PAGE).then((r) =>
        helpers.toastify("予約のリンクが無効です。もう一度試してください。", "warning")
      );
    }
  }, [
    restaurantId,
    numberOfVisitors,
    seatType,
    visitingTime,
    router.isReady,
    visitingDate,
    expiredBooking,
    paymentMethod
  ]);

  useEffect(() => {
    if (!router.isReady || _isEmpty(queryTemp) || _isEmpty(restaurantInfo)) return;
    if (
      paymentMethod == constants.PAYMENT_METHOD_VALUE.tab &&
      (!restaurantInfo?.companyInfo?.tabPaymentMethod || purpose == constants.PURPOSE_VALUE.privacy)
    ) {
      const queryCallback = { ...queryTemp };
      delete queryCallback?.courseId;
      delete queryCallback?.paymentMethod;
      Router.push(BOOKING_STEP_3 + "/?" + new URLSearchParams(queryCallback).toString()).then((r) =>
        helpers.toastify("お支払い方法が無効です。もう一度ご確認ください。", "warning")
      );
    }
  }, [purpose, paymentMethod, restaurantInfo, queryTemp, router.isReady]);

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
        "seatId",
        "visitingTime",
        "visitingDate",
        "courseId",
        "paymentMethod",
        "purpose"
      ]);
      setQueryTemp(router.query);
      dispatch(getRestaurantCheckReservationRequest(data));
    }
  }, [router.isReady, dispatch, restaurantId, router.query]);
  let { restaurantCheckReservation } = useSelector((state) => state.restaurant);
  let { createReservation } = useSelector((state) => state.reservation);
  const handleDeleted = () => {
    setCourseInfo(null);
    setIsDisabled(true);
    const queryDeleteCourse = { ...queryTemp };
    delete queryDeleteCourse.courseId;
    setQueryTemp(queryDeleteCourse);
    setCallBack(BOOKING_STEP_3 + "/?" + new URLSearchParams(queryDeleteCourse).toString());
  };

  const submitReservation = () => {
    setIsLoadingSubmit(true);
    const dataPick = [
      "numberOfVisitors",
      "paymentMethod",
      "restaurantId",
      "seatType",
      "seatId",
      "visitingDate",
      "visitingTime",
      "purpose"
    ];
    if (purpose === constants.PURPOSE_VALUE.expense) {
      dataPick.push("nameOtherCompany", "otherParticipants", "ownParticipants", "purposeMeal");
    }
    const dataSubmit = _pick(router.query, dataPick);

    if (!_isEmpty(courseInfo?._id)) {
      dataSubmit.menu = courseInfo?._id;
      delete dataSubmit?.courseId;
    }
    dataSubmit.reservationDate = helpers.convertToUTCZero(
      moment(),
      constants.MOMENT_FORMAT.YEAR_MONTH_DATE_HOUR_SECOND
    );
    dataSubmit.visitingDate = helpers.convertToUTCZero(
      moment(visitingDate),
      constants.MOMENT_FORMAT.YEAR_MONTH_DATE_HOUR_SECOND
    );
    dispatch(postCreateReservationRequest(dataSubmit));
  };

  useEffect(() => {
    const data = _get(createReservation, "data", {});
    if (!_isEmpty(data?._id)) {
      setReservationInfo(data);
      helpers.eventGA({
        action: constants.EVENT_GA_NAME.complete_booking,
        paramsSet: { user_id: helpers.getUserLogged()._id },
        params: {
          menu_id: data.menu,
          menu_name: courseInfo?.courseName,
          menu_price: data.bookingInfo.coursePrice,
          menu_quantity: data.quantity,
          subtotal_amount: data.bookingInfo.bookingPrice,
          total_amount: data.bookingInfo.bookingPrice,
          booking_id: data._id,
          restaurant_id: data.restaurantId
        }
      });
      handleShow();
      setIsLoadingSubmit(false);
    } else if (data?.error) {
      setIsLoadingSubmit(false);
    }
  }, [createReservation, courseInfo]);

  useEffect(() => {
    const entity = _get(restaurantCheckReservation, "data", {});
    if (!_isEmpty(entity?.employeeInfo)) {
      setRestaurantInfo(entity);
      if (entity.courseInfo) {
        setIsDisabled(false);
        setCourseInfo(entity.courseInfo);
      } else {
        setCourseInfo(null);
      }
      setIsLoading(false);
    } else if (entity?.error) {
      dispatch(getRestaurantCheckReservationReset());
      Router.push(HOME_PAGE);
    }
  }, [restaurantCheckReservation, dispatch]);

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
    redirectHomePage();
  };
  const redirectHomePage = () => {
    window.location.href = HOME_PAGE;
  };

  if (restaurantInfo) {
    rating.totalCount = helpers.numberPriceFormat(restaurantInfo?.evaluationPoint || 0, 1);
  }
  return (
    <>
      <div className="container booking-page text-break">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <div className="row bg-gray">
            <div className="col-12 px-0">
              <BackgroundTop
                label="最終確認"
                link={BOOKING_STEP_3 + "/?" + new URLSearchParams(router?.query).toString()}
                replace={true}
              />
            </div>

            <div className="col-12 px-3 d-flex justify-content-center mb-3">
              <div className="modal-booking-form">
                <BookingStepActive maxStep={4} stepActive={4} />
              </div>
            </div>

            <BookingRestaurantInfo
              {...{
                seatType,
                restaurantInfo,
                numberOfVisitors,
                visitingTime,
                visitingDate,
                rating
              }}
            />
            <BookingPaymentInfo
              {...{
                purpose,
                purposeMeal,
                restaurantInfo,
                ownParticipants,
                nameOtherCompany,
                otherParticipants,
                paymentMethod
              }}
            />
            <BookingMenuItemEdit {...{ restaurantInfo, courseInfo, handleDeleted, numberOfVisitors, queryTemp }} />
            <BookingEditUserProfile callBack={callBack} restaurantInfo={restaurantInfo} />
            <div className="col-12 p-3 d-flex justify-content-center bg-white">
              <ButtonSubmit
                disabled={isDisabled}
                isLoading={isLoadingSubmit}
                onClick={submitReservation}
                className="w-10 btn-submit btn-submit-multiple-select btn"
                btnName="予約する"
              />
            </div>
          </div>
        )}
        <BookingModalSuccess
          {...{ show, handleClose, restaurantInfo, reservationInfo, redirectHomePage, courseInfo }}
        />
      </div>
    </>
  );
};
export default BookingStep4Page;
