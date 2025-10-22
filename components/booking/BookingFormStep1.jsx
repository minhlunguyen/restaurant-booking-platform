import { Formik } from "formik";
import { validationBooking } from "utils/validation/user";
import "react-datepicker/dist/react-datepicker.css";
import helpers from "utils/helpers";
import constants from "utils/constants";
import _get from "lodash/get";
import _isEmpty from "lodash/isEmpty";
import _maxBy from "lodash/maxBy";
import _isNil from "lodash/isNil";
import _find from "lodash/find";
import _values from "lodash/values";
import _forEach from "lodash/forEach";
import _size from "lodash/size";
import _keys from "lodash/keys";
import _first from "lodash/first";
import React, { useEffect, useRef, useState, useCallback } from "react";
import "react-calendar/dist/Calendar.css";
import NumberOfPeopleForm from "components/user/NumberOfPeopleForm";
import moment from "moment-timezone";
import Router, { useRouter } from "next/router";
import { BOOKING_STEP_1, BOOKING_STEP_2 } from "config/AllLink";
import BookingStepActive from "components/booking/BookingStepActive";
import ButtonSubmit from "../common/ButtonSubmit";
import { getRecommendDateRequest, getAvailableTimeRequest } from "redux/actions/restaurantAction";
import { getVacantSeatGroupTypeRequest } from "redux/actions/reservationAction";
import { useDispatch, useSelector } from "react-redux";
import Helper from "utils/helpers";
import Select from "react-select";
import CommonImage from "../common/CommonImage";
import ModalFullImage from "../common/ModalFullImage";
import _map from "lodash/map";
import { Form } from "react-bootstrap";

const BookingFormStep1 = (props) => {
  const { restaurantId, numberOfVisitors, seatType, visitingTime, vacantData, offDay = [], seatId } = props;
  let { visitingDate = moment().format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE) } = props;
  visitingDate = moment(visitingDate).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE);
  const router = useRouter();
  const [errors, setErrors] = useState(null);
  const [isFutureDay, setIsFutureDay] = useState(false);
  const [nextMonth, setNextMonth] = useState(
    moment().add(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
  );
  const [prevMonth, setPrevMonth] = useState(
    moment().subtract(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
  );
  const [textCurrentMonth, setTextCurrentMonth] = useState(
    helpers.parseDatetimeData(visitingDate, constants.MOMENT_FORMAT.MONTH_YEAR_VN)
  );
  const [onclickChangeRangePrev, setOnclickChangeRangePrev] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAvailableTime, setIsLoadingAvailableTime] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isActiveDate, setIsActiveDate] = useState(true);
  const [loadRecommendDate, setLoadRecommendDate] = useState([]);
  const [loadAvailableTime, setLoadAvailableTime] = useState([]);
  const [numberPeopleMax, setNumberPeopleMax] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isRender, setIsRender] = useState(true);
  const [isChangeMonth, setIsChangeMonth] = useState(false);
  const [urlImage, setUrlImage] = useState("");
  const [seatOfType, setSeatOfType] = useState([]);
  const [vacantDataAll, setVacantDataAll] = useState([]);
  const [seatSelected, setSeatSelected] = useState({});
  const [currentVistingTime, setCurrentVistingTime] = useState(visitingTime);
  const [firstDateAvailableOfMonth, setFirstDateAvailableOfMonth] = useState(null);

  const formRef = useRef();
  const dispatch = useDispatch();
  const seatTypeConstants = Object.keys(vacantData);
  const seatTypeOptionsTemp = Object.keys(seatTypeConstants).map((value) => {
    return { value: seatTypeConstants[value], label: constants.SEAT_TYPE[seatTypeConstants[value]] };
  });

  seatTypeOptionsTemp.push({ value: "All", label: "席種類" });
  const seatTypeOptions = [];
  if (seatTypeOptionsTemp) {
    _forEach(seatTypeOptionsTemp, function (item) {
      seatTypeOptions[constants.SEAT_TYPE_POSITION[item.value]] = item;
    });
  }

  useEffect(() => {
    if (!router.isReady) return;

    setIsLoading(true);
    if (!_isNil(visitingDate)) {
      setNextMonth(
        moment(visitingDate).add(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
      );
      setPrevMonth(
        moment(visitingDate).subtract(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
      );
    }

    // Allow click prev month or not
    if (moment(visitingDate).endOf("month").diff(moment(), "months") > 0) {
      setOnclickChangeRangePrev(true);
    }

    const { startDate, endDate } = helpers.rangDateInMonth(visitingDate);
    dispatch(getRecommendDateRequest({ id: restaurantId, startDate: startDate, endDate: endDate }));
  }, [router.isReady, dispatch, restaurantId, visitingDate]);

  const { recommendDate, restaurantAvailableTime } = useSelector((state) => state.restaurant);

  useEffect(() => {
    const data = _get(recommendDate, "data", {});
    if (!_isEmpty(data)) {
      setLoadRecommendDate(data);
      setIsLoading(_get(recommendDate, "loading"));

      /***
       * Get available date of month
       */
      const findFirstDateAvailable = _find(data, function (val) {
        const [firstVal] = _values(val);
        return firstVal?.available === true;
      });
      let firstAvailableOfMonth = null;
      if (!_isEmpty(findFirstDateAvailable)) {
        setFirstDateAvailableOfMonth(_keys(findFirstDateAvailable)[0]);
        firstAvailableOfMonth = _keys(findFirstDateAvailable)[0];
      }

      /***
       * Check current choose date then set is future day to load available time exactly
       */
      const curChooseDate = moment(
        isActiveDate ? visitingDate : isChangeMonth ? firstAvailableOfMonth : formRef.current?.values?.visitingDate
      ).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH);
      if (moment(curChooseDate, constants.MOMENT_FORMAT.YEAR_MONTH_DATE).isAfter(moment())) {
        setIsFutureDay(true);
      } else {
        setIsFutureDay(false);
      }

      if (!_isEmpty(firstAvailableOfMonth)) {
        setIsLoadingAvailableTime(true);
        dispatch(
          getAvailableTimeRequest({
            id: restaurantId,
            date: moment(curChooseDate).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
          })
        );
      }
    }
  }, [recommendDate, dispatch, visitingDate, restaurantId, isActiveDate, isChangeMonth]);

  useEffect(() => {
    if (isRender && seatId && seatType && !_isEmpty(vacantDataAll)) {
      const seatFind = _find(vacantDataAll, function (item) {
        return item._id === seatId && item.type === seatType;
      });
      if (seatFind) {
        handleChangeSeatType({ value: seatFind?.type }, false);
        setSeatSelected(seatFind);
        setNumberPeopleMax(seatFind?.numberOfPeopleAccepted);
      } else {
        Router.replace(BOOKING_STEP_1 + "?restaurantId=" + restaurantId);
      }
    }
  }, [seatType, seatId, vacantDataAll, isRender, handleChangeSeatType, restaurantId]);

  useEffect(() => {
    const findDateHasBookedYet = _find(loadRecommendDate, moment(visitingDate).format("YYYY-MM-DD 00:00:00"));
    let availableDate = _values(findDateHasBookedYet);
    availableDate = availableDate[0]?.available;
    if (!availableDate) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [loadRecommendDate, visitingDate]);

  useEffect(() => {
    const data = _get(restaurantAvailableTime, "data", {});
    if (!_isEmpty(data)) {
      const resultAvailableTime = [];
      _map(data, (item) => {
        const timeVal = _get(item, "time", "");
        if (!isFutureDay && moment().isAfter(moment(timeVal, "HH:mm"))) return;
        resultAvailableTime.push(item);
      });
      setLoadAvailableTime(resultAvailableTime);
      setIsLoadingAvailableTime(_get(restaurantAvailableTime, "loading"));
      setIsDisabled(false);
      // }
    } else {
      setLoadAvailableTime([]);
      setIsDisabled(true);
    }
  }, [isFutureDay, restaurantAvailableTime]);

  useEffect(() => {
    if (!_isEmpty(loadAvailableTime)) {
      let firstAvailableTime = null;
      if (!isFutureDay) {
        const findFirstAvailableTime = _find(loadAvailableTime, function (item) {
          return !moment().isAfter(moment(item.time, "HH:mm"));
        });
        if (!_isEmpty(findFirstAvailableTime)) {
          firstAvailableTime = _get(findFirstAvailableTime, "time");
        }
      } else {
        firstAvailableTime = _get(loadAvailableTime[0], "time");
      }

      if (!_isEmpty(firstAvailableTime)) {
        /***
         * If change month then get first available time of month change
         * Else then get current vistingTime
         * Case if choose date same month then get first available time of date change
         */
        const curTime = isChangeMonth ? firstAvailableTime : currentVistingTime ?? firstAvailableTime;
        formRef?.current?.setFieldValue("visitingTime", curTime);
        const curDate = moment(
          isActiveDate
            ? visitingDate
            : isChangeMonth
            ? firstDateAvailableOfMonth
            : formRef.current?.values?.visitingDate
        ).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH);
        formRef?.current?.setFieldValue("visitingDate", curDate);
        dispatch(
          getVacantSeatGroupTypeRequest({
            restaurantId: restaurantId,
            date: curDate,
            time: curTime
          })
        );
      }
    }
  }, [
    dispatch,
    loadAvailableTime,
    restaurantId,
    isActiveDate,
    visitingDate,
    currentVistingTime,
    isFutureDay,
    firstDateAvailableOfMonth,
    isChangeMonth
  ]);

  const clickChooseRangeDate = (goStep = "next") => {
    let startDate = "";
    let endDate = "";
    if ("next" === goStep) {
      startDate = nextMonth;
      endDate = moment(nextMonth, constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
        .endOf("month")
        .format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH);
      setOnclickChangeRangePrev(true);
    } else {
      startDate = prevMonth;
      endDate = moment(prevMonth, constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
        .endOf("month")
        .format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH);
      setOnclickChangeRangePrev(false);
      if (moment(endDate).diff(moment(), "months") > 0) {
        setOnclickChangeRangePrev(true);
      }
    }
    setTextCurrentMonth(helpers.parseDatetimeData(startDate, constants.MOMENT_FORMAT.MONTH_YEAR_VN));
    setNextMonth(
      moment(startDate).add(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
    );
    setPrevMonth(
      moment(startDate).subtract(1, "months").startOf("month").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
    );
    dispatch(getRecommendDateRequest({ id: restaurantId, startDate: startDate, endDate: endDate }));
    setIsChangeMonth(true); // When change range set is change month = true
    setIsLoadingAvailableTime(true);
    // Check between date to load data
    if (moment(visitingDate).isBetween(startDate, endDate, null, "[]")) {
      // setIsDisabledAll(false);
      setIsChangeMonth(false);
      setIsActiveDate(true);
      formRef?.current?.setFieldValue("visitingDate", visitingDate);
      if (moment(visitingDate, constants.MOMENT_FORMAT.YEAR_MONTH_DATE).isAfter(moment())) {
        setIsFutureDay(true);
      } else {
        setIsFutureDay(false);
      }
    } else {
      // setIsDisabledAll(true); // Set prevent load available time and vacant seat when change range date
      setIsActiveDate(false);
      setLoadAvailableTime([]);
      setSeatOfType([]);
    }
  };

  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.handleSubmit();
    }
  };
  const handleChangeSeatType = useCallback(
    (option, isResetSeatId = true) => {
      if (!_isEmpty(vacantData)) {
        formRef.current.setFieldValue("seatType", option.value);
        if (isResetSeatId) {
          formRef.current.setFieldValue("seatId", " ");
        }
        const arrVacantSeat = option.value === "All" ? vacantDataAll : vacantData[option.value];
        setSeatOfType(arrVacantSeat);
        let seatMax = _maxBy(arrVacantSeat, "numberOfPeopleAccepted");
        setNumberPeopleMax(seatMax?.numberOfPeopleAccepted);
        resetSeatSelected(isResetSeatId, false);
        /**
         * Set default first of seat
         */
        handleSeatSelect(_first(arrVacantSeat));
      }
    },
    [vacantDataAll, vacantData]
  );

  const resetSeatSelected = (isResetSeatId = true, isResetSeatType = true) => {
    setSeatSelected(null);
    setIsRender(false);
    if (isResetSeatType) {
      formRef.current.setFieldValue("seatType", "All");
    }
    if (isResetSeatId) {
      formRef.current.setFieldValue("seatId", "");
    }
  };

  const showFullImage = (image) => {
    setShowModal(true);
    setUrlImage(image);
  };
  const handleSeatSelect = (seat) => {
    setNumberPeopleMax(seat?.numberOfPeopleAccepted);
    setSeatSelected(seat);
    formRef.current.setFieldValue("seatId", seat?._id || "");
  };
  const seatTypeDefault = (vacantSeat) => {
    return !_isEmpty(vacantSeat?.Private)
      ? "Private"
      : !_isEmpty(vacantSeat?.Table)
      ? "Table"
      : !_isEmpty(vacantSeat?.Counter)
      ? "Counter"
      : "";
  };
  const handleChangeDate = (event, date) => {
    /**
     *  Reset data avaible time and data seat when choose other date
     * */
    setLoadAvailableTime([]);
    setSeatOfType([]);
    /**
     *  If change date set is change month = false
     * */
    setIsChangeMonth(false);

    // Reset vistingTime when choose other date
    setCurrentVistingTime(undefined);

    // Set loading avaible time = true
    setIsLoadingAvailableTime(true);

    /**
     * Case after prev range time
     * Check date change is same month with visitingDate then setIsActiveDate equal false
     * And reset available time and vacant seat data
     */
    if (moment(visitingDate).isSame(moment(date), "month")) {
      setIsActiveDate(false);
    }

    /**
     * Remove and add class before call api
     */
    const elements = document.getElementsByClassName("day-show");
    for (let element of elements) {
      element.classList.remove("day-actived");
    }
    event.currentTarget.classList.add("day-actived");
    // Set new visiting date
    formRef?.current?.setFieldValue("visitingDate", date);
    //
    const data = {
      restaurantId: restaurantId,
      date: moment(date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH),
      time: formRef?.current?.values?.visitingTime
    };
    dispatch(
      getAvailableTimeRequest({
        id: restaurantId,
        date: moment(date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH)
      })
    );

    if (moment(data.date, constants.MOMENT_FORMAT.YEAR_MONTH_DATE).isAfter(moment())) {
      setIsFutureDay(true);
    } else {
      setIsFutureDay(false);
    }
    setIsLoading(false);
    resetSeatSelected();
  };

  useEffect(() => {
    const visitingDateTemp = visitingDate ? visitingDate : moment().format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE);
    const dayAvailable = Helper.checkDayAvailable(visitingDateTemp, offDay);
    if (!dayAvailable) {
      Router.replace(BOOKING_STEP_1 + "?restaurantId=" + restaurantId);
    } else if (dayAvailable !== visitingDateTemp) {
      Router.replace(BOOKING_STEP_1 + "?restaurantId=" + restaurantId + "&visitingDate=" + dayAvailable);
    }
  }, [restaurantId, visitingDate, offDay]);

  useEffect(() => {
    if (visitingDate) {
      if (moment(visitingDate).isAfter(moment())) {
        setIsFutureDay(true);
      } else {
        setIsFutureDay(false);
      }
    }
  }, [visitingDate]);
  useEffect(() => {
    //Find number max seat can choose
    if (!_isNil(vacantData)) {
      //New rule
      let arrVacantSeat = [];
      _map(vacantData, (item) => {
        arrVacantSeat = [...arrVacantSeat, ...item];
      });
      setVacantDataAll(arrVacantSeat);

      if (_isNil(seatType)) {
        formRef?.current?.setFieldValue("seatType", "All");
      }
      setSeatOfType(arrVacantSeat);

      let seatMax = _maxBy(arrVacantSeat, "numberOfPeopleAccepted");
      setNumberPeopleMax(seatMax?.numberOfPeopleAccepted);
      /**
       * Set default first of seat
       */
      handleSeatSelect(_first(arrVacantSeat));
    }
  }, [vacantData, seatType]);

  return (
    <>
      <div className="col-12 px-3 d-flex justify-content-center mb-3 bg-gray">
        <div className="modal-booking-form">
          <Formik
            innerRef={formRef}
            initialValues={{
              visitingDate: visitingDate ? new Date(visitingDate.toString()) : new Date(),
              visitingTime: visitingTime || constants.BOOKING_DEFAULT_TIME,
              numberOfVisitors: parseInt(numberOfVisitors) || 1,
              seatType: seatType ? seatType : seatTypeDefault(vacantData),
              seatId: seatId ? seatId : ""
            }}
            onSubmit={(values) => {
              setIsLoading(true);
              if (_isNil(seatSelected)) {
                return false;
              }
              const dataBooking = {
                ...values,
                visitingTime: values.visitingTime,
                visitingDate: moment(values.visitingDate).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE),
                restaurantId: restaurantId,
                expiredBooking: moment().unix() + constants.BOOKING_EXPIRED_TIME,
                seatType: seatSelected?.type,
                seatId: seatSelected?._id
              };
              helpers.eventGA({
                action: constants.EVENT_GA_NAME.booking_step1,
                paramsSet: { user_id: helpers.getUserLogged()._id },
                params: {
                  booking_date: dataBooking.visitingDate,
                  booking_time: dataBooking.visitingTime,
                  booking_number_of_people: dataBooking.numberOfVisitors,
                  seat_type: dataBooking.seatType
                }
              });
              router.replace({
                pathname: BOOKING_STEP_2,
                query: dataBooking
              });
            }}
            validationSchema={validationBooking}
          >
            {(props) => {
              const { values, touched, errors, handleChange, handleBlur, handleSubmit, setFieldValue } = props;
              setTimeout(() => setErrors(errors), 0);
              return (
                <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
                  <BookingStepActive maxStep={4} stepActive={1} />
                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row gutters form-profile">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                          {/* ==== Render Calendar ==== */}
                          <div className="cusCalendar pb-1 pt-1 clearfix">
                            <div className="calendar-header clearfix">
                              <div className="calendar-icon">
                                <div className="d-flex flex-row btn-open-multiple-select">
                                  <i className="glyphicon calendar me-2 mt-2"></i>
                                  <span className="profile-item-title mt-15">日時</span>
                                </div>
                              </div>
                              <div className="calendar-choose">
                                {(() => {
                                  let input = [];
                                  input.push(
                                    <div
                                      key={"next"}
                                      className="calendar-button calendar-next calendar-available"
                                      onClick={() => clickChooseRangeDate("next")}
                                    >
                                      <i className="glyphicon arrow-right icon-20"></i>
                                    </div>
                                  );
                                  input.push(
                                    <div key={textCurrentMonth} className="calendar-full-month">
                                      {textCurrentMonth}
                                    </div>
                                  );
                                  input.push(
                                    <div
                                      key={"prev"}
                                      className={
                                        onclickChangeRangePrev
                                          ? "calendar-button calendar-prev calendar-available"
                                          : "calendar-button calendar-prev"
                                      }
                                      onClick={() => (onclickChangeRangePrev ? clickChooseRangeDate("prev") : "")}
                                    >
                                      <i className="glyphicon arrow-left icon-20"></i>
                                    </div>
                                  );
                                  return input;
                                })()}
                              </div>
                            </div>
                            <div className="calender-day clearfix">
                              <div className="day-week">月</div>
                              <div className="day-week">火</div>
                              <div className="day-week">水</div>
                              <div className="day-week">木</div>
                              <div className="day-week">金</div>
                              <div className="day-week day-week-sat">土</div>
                              <div className="day-week day-week-sun">日</div>

                              {(() => {
                                let input = [];
                                let dayInWeek = constants.RESTAURANT_OFFDAY;

                                let firstCell = false;
                                _forEach(loadRecommendDate, function (dateItem) {
                                  for (let i = 0; i < _size(dayInWeek); i++) {
                                    const dayShow = _values(dateItem);
                                    const originDay = _keys(dateItem)[0];
                                    const dayDetail = helpers.parseDatetimeData(originDay, "DD");
                                    const dayCompareWithUrl = helpers.parseDatetimeData(
                                      originDay,
                                      constants.MOMENT_FORMAT.YEAR_MONTH_DATE
                                    );
                                    const dayOfWeek = dayShow[0]["day"];
                                    const dayAvailable = dayShow[0]["available"];
                                    if (dayOfWeek === dayInWeek[i]) {
                                      let classDay = "day-show";
                                      let iconDay = "glyphicon icon-dash icon-16";
                                      if (moment(originDay).add(1, "days").isBefore(moment())) {
                                        classDay += " day-disabled";
                                      } else {
                                        if (dayAvailable) {
                                          classDay += " day-available";
                                          iconDay = "glyphicon icon-circle icon-16";
                                        }
                                        if (!dayAvailable) classDay += " day-invalid";
                                      }

                                      if (dayCompareWithUrl === visitingDate) classDay += " day-actived";
                                      if (isChangeMonth && originDay === firstDateAvailableOfMonth)
                                        classDay += " day-actived";

                                      if (dayOfWeek === "Sat") classDay += " day-week-sat";
                                      if (dayOfWeek === "Sun") classDay += " day-week-sun";

                                      input.push(
                                        <div
                                          id={`day${dayDetail}`}
                                          className={classDay}
                                          key={dayDetail}
                                          onClick={(e) => (dayAvailable ? handleChangeDate(e, dayCompareWithUrl) : "")}
                                        >
                                          <span>{dayDetail}</span>
                                          <div className="mt-1">
                                            <i className={iconDay}></i>
                                          </div>
                                        </div>
                                      );
                                      firstCell = true;
                                      return;
                                    }
                                    if (dayOfWeek !== dayInWeek[i] && !firstCell) {
                                      input.push(<div key={`${i}_nbsp`}>&nbsp;</div>);
                                    }
                                  }
                                });
                                return input;
                              })()}
                            </div>
                          </div>
                          {/* Finished */}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row gutters form-profile">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                          <div className="form-group">
                            <div className="profile-item align-items-center">
                              <div className="box-timepicker">
                                <div className="txt-label">
                                  <div className="d-flex flex-row btn-open-multiple-select">
                                    <i className="glyphicon icon-20 clock me-2 mt-2" />
                                    <span className="profile-item-title mt-15">日時</span>
                                  </div>
                                </div>
                                {!_isEmpty(loadAvailableTime) ? (
                                  <Form.Select
                                    size="sm"
                                    name="visitingTime"
                                    className="select-timepicker"
                                    onChange={(event) => {
                                      const timeChangeVal = event.target.value;
                                      setFieldValue("visitingTime", timeChangeVal);
                                      resetSeatSelected();
                                      dispatch(
                                        getVacantSeatGroupTypeRequest({
                                          restaurantId: restaurantId,
                                          date: moment(values.visitingDate).format(
                                            constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH
                                          ),
                                          time: timeChangeVal
                                        })
                                      );
                                    }}
                                    disabled={isDisabled}
                                    value={values.visitingTime}
                                  >
                                    {loadAvailableTime.map((item, index) => {
                                      const timeVal = _get(item, "time", "");
                                      return (
                                        <option key={index} value={timeVal}>
                                          {timeVal}
                                        </option>
                                      );
                                    })}
                                  </Form.Select>
                                ) : (
                                  !isLoadingAvailableTime && (
                                    <span className="no-available-time fo-14">予約できる日時がありません。</span>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row gutters form-profile">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                          <div className="form-group">
                            <div className="profile-item align-items-center">
                              <div className="box-timepicker box-timepicker-booking">
                                <div className="txt-label">
                                  <div className="d-flex flex-row btn-open-multiple-select">
                                    <i className="glyphicon icon-20 guest me-2 mt-2" />
                                    <span className="profile-item-title mt-15">人数</span>
                                  </div>
                                </div>
                                <NumberOfPeopleForm
                                  value={values.numberOfVisitors}
                                  name="numberOfPeople"
                                  onChange={(option) => setFieldValue("numberOfVisitors", option)}
                                  numberPeopleMax={numberPeopleMax}
                                  seatType={formRef?.current?.values?.seatType}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card mt-3">
                    <div className="card-body">
                      <div className="row gutters form-profile">
                        <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 seat-area">
                          <div className="form-group">
                            <div className="txt-label">
                              <div className="row">
                                <div className="col-6">
                                  <div className="d-flex flex-row btn-open-multiple-select">
                                    <i className="glyphicon icon-20 icon-seat me-2 mt-2" />
                                    <span className="profile-item-title mt-15">席を選択</span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="form-group form-seat-select px-0">
                                    <Select
                                      isSearchable={false}
                                      name="seatType"
                                      className="basic-select"
                                      value={
                                        values.seatType
                                          ? seatTypeOptions.filter((option) => option.value === values.seatType)
                                          : ""
                                      }
                                      classNamePrefix="select"
                                      options={seatTypeOptions}
                                      onChange={(option) => handleChangeSeatType(option)}
                                      onBlur={handleBlur}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                            {!_isEmpty(seatOfType) && !isDisabled ? (
                              seatOfType.map((seat, index) => {
                                return (
                                  <div key={"seat-" + index}>
                                    <div
                                      key={seat._id}
                                      className={`d-flex flex-column cursor-pointer ${
                                        seat?._id === seatSelected?._id ? "seat-selected" : ""
                                      } btn-open-multiple-select-seat`}
                                      onClick={() => handleSeatSelect(seat)}
                                    >
                                      <div className="d-flex">
                                        <div className="">
                                          {seat?.seatImage && (
                                            <div className="seat-img">
                                              <CommonImage src={seat?.seatImage} layout="fill" alt="" />
                                              <div
                                                className="icon-full-zoom-area"
                                                onClick={() => {
                                                  showFullImage(seat?.seatImage);
                                                }}
                                              >
                                                <i className="glyphicon icon-16 icon-full-zoom" />
                                              </div>
                                            </div>
                                          )}
                                        </div>
                                        <div className="ms-3 fo-12">
                                          <span className="fo-14">{seat?.seatName}</span>
                                          <br />
                                          <span className="text-color-777">受付人数：</span>
                                          {seat?.numberOfPeopleAccepted}
                                          <br />
                                          <span className="text-color-777">席種類：</span>
                                          {constants.SEAT_TYPE[seat?.type]}
                                        </div>

                                        <div className="ms-auto d-flex align-items-center">
                                          <i
                                            className={`glyphicon icon-20 ${
                                              seat?._id === seatSelected?._id ? "icon-checked" : "icon-check-circle"
                                            }`}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="row">
                                      <div className="col-12">
                                        <div className="line-dash"></div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })
                            ) : (
                              <div className="row">
                                <div className="col-12">
                                  <div className="d-flex flex-row btn-open-multiple-select justify-content-center fo-14 mt-2">
                                    {" "}
                                    予約できる席がありません
                                  </div>
                                </div>
                              </div>
                            )}
                            <input readOnly={true} name="seatId" value={values.seatId} hidden={true} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ModalFullImage showModal={showModal} setShowModal={setShowModal} urlImage={urlImage} />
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

export default BookingFormStep1;
