import { Formik } from "formik";
import { validationBookingStep3 } from "utils/validation/user";
import "react-datepicker/dist/react-datepicker.css";
import _isEmpty from "lodash/isEmpty";
import React, { useEffect, useRef, useState } from "react";
import "react-calendar/dist/Calendar.css";
import { useRouter } from "next/router";
import { BOOKING_STEP_4 } from "config/AllLink";
import BookingStepActive from "components/booking/BookingStepActive";
import ButtonSubmit from "../common/ButtonSubmit";
import constants from "utils/constants";
import helpers from "utils/helpers";

const BookingFormStep3 = (props) => {
  const {
    restaurantId,
    numberOfVisitors,
    seatType,
    seatId,
    visitingTime,
    visitingDate,
    nameOtherCompany = "",
    otherParticipants = "",
    ownParticipants = "",
    paymentMethod,
    purpose = "",
    purposeMeal = "",
    expiredBooking,
    restaurantInfo
  } = props;
  const router = useRouter();
  const [errors, setErrors] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDelayButtonFinish, setIsDelayButtonFinish] = useState(true);
  const [isDisabledPaymentTab, setIsDisabledPaymentTab] = useState(true);
  const formRef = useRef();
  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.handleSubmit();
    }
  };
  useEffect(() => {
    setTimeout(() => {
      setIsDelayButtonFinish(false);
    }, 1000);
  }, []);
  useEffect(() => {
    if (purpose == constants.PURPOSE_VALUE.expense && restaurantInfo?.companyInfo?.tabPaymentMethod) {
      setIsDisabledPaymentTab(false);
      formRef?.current?.setFieldValue("paymentMethod", paymentMethod);
    }
  }, [purpose, restaurantInfo, paymentMethod]);

  return (
    <>
      <div className="col-12 px-3 justify-content-center mb-3 bg-gray">
        <div className="modal-booking-form">
          <Formik
            innerRef={formRef}
            initialValues={{
              paymentMethod: isDisabledPaymentTab
                ? constants.PAYMENT_METHOD_VALUE.local
                : paymentMethod
                ? paymentMethod
                : ""
            }}
            onSubmit={(values) => {
              setIsLoading(true);
              let dataBooking = {
                ...values,
                restaurantId: restaurantId,
                numberOfVisitors: numberOfVisitors,
                visitingTime: visitingTime,
                visitingDate: visitingDate,
                seatType: seatType,
                seatId: seatId,
                expiredBooking: expiredBooking,
                purpose: purpose,
                courseId: restaurantInfo?.vacantSeatInfo?.designatedCourse
              };
              if (purpose == constants.PURPOSE_VALUE.expense) {
                dataBooking = {
                  ...dataBooking,
                  purposeMeal: purposeMeal,
                  ownParticipants: ownParticipants,
                  otherParticipants: otherParticipants,
                  nameOtherCompany: nameOtherCompany
                };
              }
              helpers.eventGA({
                action: constants.EVENT_GA_NAME.booking_step3,
                paramsSet: { user_id: helpers.getUserLogged()._id },
                params: {
                  method_of_payment: dataBooking.paymentMethod
                }
              });
              router.replace({
                pathname: BOOKING_STEP_4,
                query: dataBooking
              });
            }}
            validationSchema={validationBookingStep3}
          >
            {(props) => {
              const { values, touched, errors, handleChange, handleBlur, handleSubmit, setFieldValue } = props;
              setTimeout(() => setErrors(errors), 0);
              return (
                <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
                  <BookingStepActive maxStep={4} stepActive={3} />

                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row mx-0">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 px-0">
                          <div className="form-group">
                            <div className="txt-label">
                              <div className="d-flex flex-row btn-open-multiple-select">
                                <i className="glyphicon icon-20 icon-credit-card me-2 mt-2" />
                                <span className="profile-item-title mt-2 fo-14">
                                  <b>支払い方法</b>
                                </span>
                              </div>
                            </div>
                            <div className="d-flex flex-column btn-open-multiple-select select-seat px-3">
                              <div className="form-check px-3">
                                <div className="row mx-0">
                                  <div className="col-2">
                                    <input
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="form-check-input"
                                      value={constants.PAYMENT_METHOD_VALUE.local}
                                      type="radio"
                                      name="paymentMethod"
                                      checked={
                                        values.paymentMethod === constants.PAYMENT_METHOD_VALUE.local ||
                                        isDisabledPaymentTab
                                      }
                                      id="paymentLocal"
                                    />
                                  </div>
                                  <div className="col-10 ps-0">
                                    <label className="form-check-label" htmlFor="paymentLocal">
                                      <div className="row my-2 mx-0">
                                        <div className="col-12 d-flex align-items-center fo-14 text-black ps-0">
                                          <b>{constants.PAYMENT_METHOD.local}</b>
                                        </div>
                                      </div>
                                    </label>
                                  </div>
                                </div>
                              </div>
                              {!isDisabledPaymentTab && (
                                <div className="form-check my-2 px-3 mx-0">
                                  <div className="row mx-0">
                                    <div className="col-2">
                                      <input
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={constants.PAYMENT_METHOD_VALUE.tab}
                                        className="form-check-input"
                                        type="radio"
                                        name="paymentMethod"
                                        checked={values.paymentMethod === constants.PAYMENT_METHOD_VALUE.tab}
                                        id="paymentTab"
                                        disabled={isDisabledPaymentTab}
                                      />
                                    </div>
                                    <div className={`col-10 ps-0 ${isDisabledPaymentTab ? "payment-disabled" : ""}`}>
                                      <label className="form-check-label" htmlFor="paymentTab">
                                        <div className="row my-2">
                                          <div className="col-12 d-flex align-items-center fo-14 text-black">
                                            <b>{constants.PAYMENT_METHOD.tab}</b>
                                          </div>
                                        </div>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              )}
                              {errors.paymentMethod && touched.paymentMethod && (
                                <div className="input-feedback my-2">{errors.paymentMethod}</div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              );
            }}
          </Formik>
        </div>
      </div>
      <div className="col-12 px-3 d-flex justify-content-center mb-3">
        <ButtonSubmit
          disabled={!_isEmpty(errors) || isDelayButtonFinish}
          isLoading={isLoading}
          onClick={handleSubmit}
          className="w-10 btn-submit btn-submit-multiple-select btn"
          btnName="次へ"
        />
      </div>
    </>
  );
};

export default BookingFormStep3;
