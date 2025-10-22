import { Formik } from "formik";
import { validationBookingStep2Local, validationBookingStep2Tab } from "utils/validation/user";
import "react-datepicker/dist/react-datepicker.css";
import constants from "utils/constants";
import _isEmpty from "lodash/isEmpty";
import React, { useEffect, useRef, useState } from "react";
import "react-calendar/dist/Calendar.css";
import moment from "moment-timezone";
import { useRouter } from "next/router";
import { BOOKING_STEP_3 } from "config/AllLink";
import Select from "react-select";
import BookingStepActive from "components/booking/BookingStepActive";
import ButtonSubmit from "../common/ButtonSubmit";
import helpers from "utils/helpers";

const BookingFormStep2 = (props) => {
  const {
    restaurantId,
    numberOfVisitors,
    seatType,
    seatId,
    visitingTime,
    visitingDate,
    restaurantInfo,
    nameOtherCompany = "",
    otherParticipants = "",
    ownParticipants = "",
    purpose,
    purposeMeal = "",
    expiredBooking
  } = props;
  const router = useRouter();
  const [isHidden, setIsHidden] = useState(true); //true: local, false : tab
  const [errors, setErrors] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef();
  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.handleSubmit();
    }
  };
  const handleChangeHidden = (status) => {
    if (status) {
      const fields = ["ownParticipants", "nameOtherCompany", "otherParticipants", "purposeMeal"];
      fields.forEach((field) => {
        formRef.current.setFieldValue(field, "");
      });
    }
    setTimeout(() => {
      setIsHidden(status);
      formRef?.current?.validateForm();
    }, 200);
  };

  useEffect(() => {
    if (purpose === constants.PURPOSE_VALUE.expense) {
      const objectCallBack = {
        ownParticipants: ownParticipants,
        nameOtherCompany: nameOtherCompany,
        otherParticipants: otherParticipants,
        purposeMeal: purposeMeal
      };
      setIsHidden(false);
      Object.keys(objectCallBack).forEach((value) => {
        formRef.current.setFieldValue(value, objectCallBack[value]);
      });
    }
  }, [purpose, ownParticipants, nameOtherCompany, otherParticipants, purposeMeal]);
  const purposeConstants = restaurantInfo?.purpose;

  const purposeOptions = Object.keys(purposeConstants).map((value) => {
    return { value: purposeConstants[value], label: purposeConstants[value] };
  });
  return (
    <>
      <div className="col-12 px-3 d-flex justify-content-center mb-3 bg-gray">
        <div className="modal-booking-form">
          <Formik
            innerRef={formRef}
            initialValues={
              isHidden
                ? {
                    purpose: purpose ? purpose : ""
                  }
                : {
                    purpose: purpose ? purpose : "",
                    purposeMeal: purposeMeal ? purposeMeal : "",
                    otherParticipants: otherParticipants ? otherParticipants : "",
                    nameOtherCompany: nameOtherCompany ? nameOtherCompany : "",
                    ownParticipants: ownParticipants ? ownParticipants : ""
                  }
            }
            onSubmit={(values) => {
              setIsLoading(true);
              const dataBooking = {
                ...values,
                restaurantId: restaurantId,
                numberOfVisitors: numberOfVisitors,
                visitingTime: visitingTime,
                visitingDate: visitingDate,
                seatType: seatType,
                seatId: seatId,
                expiredBooking: expiredBooking
              };
              helpers.eventGA({
                action: constants.EVENT_GA_NAME.booking_step2,
                paramsSet: { user_id: helpers.getUserLogged()._id },
                params: {
                  purpose_of_use: dataBooking.purpose
                }
              });
              router.replace({
                pathname: BOOKING_STEP_3,
                query: dataBooking
              });
            }}
            validationSchema={isHidden ? validationBookingStep2Local : validationBookingStep2Tab}
          >
            {(props) => {
              const { values, touched, errors, handleChange, handleBlur, handleSubmit, setFieldValue } = props;
              setTimeout(() => setErrors(errors), 0);
              return (
                <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
                  <BookingStepActive maxStep={4} stepActive={2} />

                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row p-3 fo-14">
                        <div className="col d-flex ms-1">
                          <i className="glyphicon icon-20 calendar me-2" />
                          <span className="profile-item-title">{`${moment(visitingDate).format(
                            constants.MOMENT_FORMAT.MONTH_DAY_SLASH
                          )}(${constants.DAY_OF_WEEK_VN[moment(visitingDate).weekday()]})`}</span>
                        </div>
                        <div className="col border-left px-0 d-flex justify-content-center">
                          <i className="glyphicon icon-20 clock ms-3 me-2" />
                          <span className="profile-item-title">{visitingTime}</span>
                        </div>
                        <div className="col border-left ps-0 d-flex justify-content-center">
                          <i className="glyphicon icon-20 guest ms-3 me-2" />
                          <span className="profile-item-title">{numberOfVisitors}名</span>
                        </div>
                        <div className="col-12 mt-2 d-flex align-items-center ms-1">
                          <i className="glyphicon icon-20 icon-seat me-2" />
                          <span className="profile-item-title pe-1 mt-1">
                            {restaurantInfo?.vacantSeatInfo?.seatName}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row mx-0">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 px-0">
                          <div className="form-group">
                            <div className="txt-label">
                              <div className="d-flex flex-row btn-open-multiple-select">
                                <i className="glyphicon icon-20 purpose me-2 mt-2" />
                                <span className="profile-item-title mt-15">利用目的</span>
                              </div>
                            </div>
                            <div className="d-flex flex-column btn-open-multiple-select select-seat px-3">
                              <div className="form-check my-2 px-3 mx-0">
                                <div className="row mx-0">
                                  <div className="col-2">
                                    <input
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      value={constants.PURPOSE_VALUE.expense}
                                      className="form-check-input"
                                      type="radio"
                                      name="purpose"
                                      checked={values.purpose === constants.PURPOSE_VALUE.expense}
                                      onClick={() => handleChangeHidden(false)}
                                      id={constants.PURPOSE_VALUE.expense}
                                    />
                                  </div>
                                  <div className="col-10 ps-0">
                                    <label className="form-check-label mb-2" htmlFor={constants.PURPOSE_VALUE.expense}>
                                      <div className="row my-2">
                                        <div className="col-12 d-flex align-items-center fo-14 text-black">
                                          <b>{constants.PURPOSE_TEXT.expense}</b>
                                        </div>
                                      </div>
                                      <span className="select-content">所属企業に経費精算する場合はこちら。</span>
                                    </label>
                                  </div>
                                </div>
                                <div className={`row form-info-user mx-0 ${isHidden ? "d-none" : ""}`}>
                                  <div className="col-12 mb-3 px-0">
                                    <div className="line-dash"></div>
                                  </div>
                                  <div className="col-12 mb-4 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required">会食目的</label>
                                      <Select
                                        name="purposeMeal"
                                        className="basic-select"
                                        value={
                                          values.purposeMeal
                                            ? purposeOptions.filter((option) => option.value === values.purposeMeal)
                                            : ""
                                        }
                                        classNamePrefix="select"
                                        options={purposeOptions}
                                        onChange={(option) => setFieldValue("purposeMeal", option.value)}
                                        onBlur={handleBlur}
                                        placeholder="選択してください"
                                      />
                                    </div>
                                    {errors.purposeMeal && touched.purposeMeal && (
                                      <div className="input-feedback mt-0">{errors.purposeMeal}</div>
                                    )}
                                  </div>
                                  <div className="col-12 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required">あなたの名前</label>
                                      <input
                                        name="employeeName"
                                        type="text"
                                        value={restaurantInfo?.employeeInfo?.employeeName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled
                                      />
                                    </div>
                                  </div>
                                  <div className="col-12 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required">会社名</label>
                                      <input
                                        name="companyName"
                                        type="text"
                                        value={restaurantInfo?.employeeInfo?.companyName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        disabled
                                      />
                                    </div>
                                  </div>
                                  <div className="col-12 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required">社内参加者</label>
                                      <input
                                        placeholder="参加者の氏名を入力してください"
                                        name="ownParticipants"
                                        type="text"
                                        value={values.ownParticipants}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={errors.ownParticipants && touched.ownParticipants && "error"}
                                      />
                                      {errors.ownParticipants && touched.ownParticipants && (
                                        <div className="input-feedback">{errors.ownParticipants}</div>
                                      )}
                                    </div>
                                  </div>
                                  <div className="col-12 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required">相手会社名</label>
                                      <input
                                        placeholder="参加される相手企業の会社名を入力してください"
                                        name="nameOtherCompany"
                                        type="text"
                                        value={values.nameOtherCompany}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={errors.nameOtherCompany && touched.nameOtherCompany && "error"}
                                      />
                                      {errors.nameOtherCompany && touched.nameOtherCompany && (
                                        <div className="input-feedback">{errors.nameOtherCompany}</div>
                                      )}
                                    </div>
                                  </div>
                                  <div className="col-12 px-0">
                                    <div className="form-group px-0">
                                      <label className="input-required" htmlFor="email">
                                        社外参加者
                                      </label>
                                      <input
                                        name="otherParticipants"
                                        placeholder="招待する参加者の氏名を入力してください"
                                        type="text"
                                        value={values.otherParticipants}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        className={errors.otherParticipants && touched.otherParticipants && "error"}
                                      />
                                      {errors.otherParticipants && touched.otherParticipants && (
                                        <div className="input-feedback">{errors.otherParticipants}</div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="form-check px-3">
                                <div className="row mx-0">
                                  <div className="col-2">
                                    <input
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      className="form-check-input"
                                      value={constants.PURPOSE_VALUE.privacy}
                                      type="radio"
                                      name="purpose"
                                      checked={values.purpose === constants.PURPOSE_VALUE.privacy}
                                      onClick={() => handleChangeHidden(true)}
                                      id={constants.PURPOSE_VALUE.privacy}
                                    />
                                  </div>
                                  <div className="col-10 ps-0">
                                    <label className="form-check-label mb-2" htmlFor={constants.PURPOSE_VALUE.privacy}>
                                      <div className="row my-2 mx-0">
                                        <div className="col-12 d-flex align-items-center fo-14 text-black ps-0">
                                          <b>{constants.PURPOSE_TEXT.privacy}</b>
                                        </div>
                                      </div>
                                      <span className="select-content">個人で利用される場合はこちら。</span>
                                    </label>
                                  </div>
                                </div>
                              </div>
                              {errors.purpose && touched.purpose && (
                                <div className="input-feedback my-2">{errors.purpose}</div>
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
          disabled={!_isEmpty(errors)}
          isLoading={isLoading}
          onClick={handleSubmit}
          className="w-10 btn-submit btn-submit-multiple-select btn"
          btnName="次へ"
        />
      </div>
    </>
  );
};

export default BookingFormStep2;
