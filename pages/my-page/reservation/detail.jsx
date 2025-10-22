import React, { useEffect, useState } from "react";
import { getEmployeeReservationDetailsRequest } from "redux/actions/employeeReservationDetailsAction";
import { getUsageInfoListReset } from "redux/actions/employeeUsageInfoAction";
import { useDispatch, useSelector } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _toLower from "lodash/toLower";
import helpers from "utils/helpers";
import Loading from "components/common/Loading";
import BasicInfo from "components/reservationDetails/BasicInfo";
import BookingDetails from "components/reservationDetails/BookingDetails";
import BookingStatus from "components/reservationDetails/BookingStatus";
import ContactDetails from "components/reservationDetails/ContactDetails";
import CourseDetails from "components/reservationDetails/CourseDetails";
import Summary from "components/reservationDetails/Summary";
import VisitingBasic from "components/reservationDetails/VisitingBasic";
import CancelButton from "components/reservationDetails/CancelButton";
import { MYPAGE_RESERVATION_HISTORY_LINK } from "config/AllLink";
import { putEmployeeReservationChangeCancelledStatusReset } from "redux/actions/employeeReservationChangeStatusAction";
import constants from "utils/constants";

const EmployeeReservationDetails = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;
  const [entity, setEntity] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    } else {
      setIsLoading(true);
      dispatch(getEmployeeReservationDetailsRequest({ id: id }));
    }
  }, [router.isReady, dispatch, id]);

  let { employeeReservationDetails } = useSelector((state) => state.reservationDetails);
  let { employeeReservationChangeStatus } = useSelector((state) => state.reservationChangeStatus);

  let quantity = 1;
  let rating = {
    voted: true,
    disableText: true,
    showCount: true,
    totalCount: helpers.numberPriceFormat(1, 1)
  };

  useEffect(() => {
    const entity = _get(employeeReservationDetails, "data", {});
    if (!_isEmpty(entity)) {
      setEntity(entity);
      setIsLoading(false);
    }
  }, [employeeReservationDetails]);
  useEffect(() => {
    const entity = _get(employeeReservationChangeStatus, "data", {});
    if (!_isEmpty(entity)) {
      setEntity(entity);
      helpers.eventGA({
        action: constants.EVENT_GA_NAME.cancel_booking,
        paramsSet: { user_id: helpers.getUserLogged()._id },
        params: {
          booking_id: entity._id
        }
      });
      setIsLoading(false);
      helpers.toastify("キャンセル成功です。", "success");
      dispatch(putEmployeeReservationChangeCancelledStatusReset());
    }
  }, [employeeReservationChangeStatus, dispatch]);

  if (entity.numberOfVisitors) {
    quantity = entity.numberOfVisitors;
  }
  if (entity.restaurantInfo) {
    rating.totalCount = helpers.numberPriceFormat(entity.restaurantInfo?.evaluationPoint || 0, 1);
  }

  const handleClickUsageInfoList = (e) => {
    e.preventDefault();
    dispatch(getUsageInfoListReset());
    router.push(`${MYPAGE_RESERVATION_HISTORY_LINK}?status=${_toLower(entity.orderStatus)}`);
  };

  return (
    <>
      <div className="container employee-reservation-details text-break">
        <div className="subject">
          <span onClick={(e) => handleClickUsageInfoList(e)}></span>
          <h3>予約の詳細</h3>
        </div>

        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <>
            <BookingStatus id={entity._id} orderStatus={entity.orderStatus} />
            <BasicInfo restaurantInfo={entity.restaurantInfo} rating={rating} orderStatus={entity.orderStatus} />
            <VisitingBasic entity={entity} restaurantInfo={entity.restaurantInfo} />
            <BookingDetails entity={entity} companyInfo={entity.companyInfo} employeeInfo={entity.employeeInfo} />
            {entity?.bookingInfo && (
              <CourseDetails courseInfo={entity.courseInfo} bookingInfo={entity?.bookingInfo} quantity={quantity} />
            )}
            <Summary
              courseInfo={entity.courseInfo}
              bookingInfo={entity?.bookingInfo}
              quantity={quantity}
              usageAmount={entity.usageAmount}
            />
            <ContactDetails employeeInfo={entity.employeeInfo} />
            <CancelButton orderStatus={entity.orderStatus} id={entity._id} />
          </>
        )}
      </div>
    </>
  );
};

export default EmployeeReservationDetails;
