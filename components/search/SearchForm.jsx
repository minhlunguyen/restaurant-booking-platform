import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { validationSearch } from "utils/validation/user";
import { getSearchRestaurantRequest } from "redux/actions/searchAction";
import "react-datepicker/dist/react-datepicker.css";
import helpers from "utils/helpers";
import constants from "utils/constants";
import i18n from "i18n";
import _isEmpty from "lodash/isEmpty";
import _isArray from "lodash/isArray";
import React, { useEffect, useRef, useState } from "react";
import MultipleSelect from "components/common/MultipleSelect";
import MultipleTabSelect from "components/common/MultipleTabSelect";
import { Button } from "react-bootstrap";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import TimePicker from "react-bootstrap-time-picker";
import NumberOfPeopleForm from "components/user/NumberOfPeopleForm";
import moment from "moment-timezone";
import { useRouter } from "next/router";
import { SEARCH_RESULT_LINK } from "config/AllLink";
import ButtonSubmit from "components/common/ButtonSubmit";

const SearchForm = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { searchRestaurant } = useSelector((state) => state.search);
  const { purpose, area, date, time, numberOfPeople } = router.query;
  const formRef = useRef();

  const restaurantPurpose = constants.RESTAURANT_PURPOSE;
  const restaurantPurposeOptions = helpers.convertSelectData(restaurantPurpose);

  const areaOptions = constants.AREA;
  const handleResetForm = () => {
    const objInit = {
      purpose: [],
      area: [],
      date: moment().add("days", 1).toDate(),
      time: constants.VISITING_TIME_DEFAULT_SECOND,
      numberOfPeople: 1
    };
    Object.keys(objInit).forEach((value) => {
      formRef?.current?.setFieldValue(value, objInit[value]);
    });
  };

  useEffect(() => {
    setIsLoading(searchRestaurant.loading);
  }, [searchRestaurant]);

  return (
    <>
      <Formik
        enableReinitialize={true}
        innerRef={formRef}
        initialValues={{
          purpose: purpose ? (_isArray(purpose) ? purpose : purpose.split(",")) : [],
          area: area ? (_isArray(area) ? area : area.split(",")) : [],
          date: date ? new Date(date.toString()) : moment().add("days", 1).toDate(),
          time: time ? helpers.convertHourMinuteToSecond(time) : constants.VISITING_TIME_DEFAULT_SECOND,
          numberOfPeople: parseInt(numberOfPeople) || 1
        }}
        onSubmit={(values) => {
          const dataSearch = {
            ...values,
            time: helpers.convertSecondToHourMinute(values.time),
            date: moment(values.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME),
            dateUTC: helpers.convertToUTCZero(
              moment(values.date).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME),
              constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME
            )
          };
          helpers.eventGA({
            action: constants.EVENT_GA_NAME.view_restaurant_list,
            paramsSet: { user_id: helpers.getUserLogged()._id },
            params: {
              reference_page: constants.REFERENCE_PAGE.search
            }
          });
          window.location.href = SEARCH_RESULT_LINK + "/?" + new URLSearchParams(dataSearch).toString();

          // router.push({
          //   pathname: SEARCH_RESULT_LINK,
          //   query: dataSearch
          // });
          setIsLoading(true);
        }}
        validationSchema={validationSearch}
      >
        {(props) => {
          const { values, touched, errors, handleBlur, handleSubmit, handleReset, setFieldValue } = props;
          return (
            <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
              <div className="card mt-3">
                <div className="card-body">
                  <div className="row gutters form-profile">
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                      <div className="form-group">
                        <MultipleTabSelect
                          label={i18n.t("form.area")}
                          icon="area"
                          name="area"
                          field="area"
                          options={areaOptions}
                          classNamePrefix="select"
                          onChange={(option) =>
                            setFieldValue(
                              "area",
                              option.map((item) => item.value)
                            )
                          }
                          onBlur={handleBlur}
                          placeholder={i18n.t("placeholder.select")}
                          className="form-group"
                          value={values.area}
                        />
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
                          <div className="box-calendar">
                            <div className="txt-label">
                              <div className="d-flex flex-row btn-open-multiple-select">
                                <i className="glyphicon calendar me-2 mt-2" />
                                <span className="profile-item-title mt-15">
                                  <b>日時</b>
                                </span>
                              </div>
                            </div>
                            <Calendar
                              showNeighboringMonth={false}
                              onChange={(option) => setFieldValue("date", option)}
                              locale="vi-VN"
                              name="date"
                              nextLabel=<i className="glyphicon arrow-right" />
                              prevLabel=<i className="glyphicon arrow-left icon-20" />
                              minDate={new Date()}
                              formatDay={(locale, date) => {
                                return (
                                  <div className="">
                                    <div className={`day-of-week-${moment(date).weekday()}`}>
                                      {parseInt(new Date(date).toLocaleDateString(locale, { day: "numeric" }))}
                                    </div>
                                    <div className="mt-1">
                                      <i className="glyphicon cursor-pointer icon-circle icon-16"></i>
                                    </div>
                                  </div>
                                );
                              }}
                              value={values.date}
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
                            <TimePicker
                              start="06:00"
                              end="22:00"
                              name="time"
                              className="select-timepicker"
                              format={24}
                              initialValue={constants.BOOKING_DEFAULT_TIME}
                              onChange={(time) => setFieldValue("time", time)}
                              value={values.time}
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
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                      <div className="form-group">
                        <div className="profile-item align-items-center">
                          <div className="box-timepicker">
                            <div className="txt-label">
                              <div className="d-flex flex-row btn-open-multiple-select">
                                <i className="glyphicon icon-20 guest me-2 mt-2" />
                                <span className="profile-item-title mt-15">人数</span>
                              </div>
                            </div>
                            <NumberOfPeopleForm
                              value={values.numberOfPeople}
                              name="numberOfPeople"
                              onChange={(option) => setFieldValue("numberOfPeople", option)}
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
                    <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                      <div className="form-group">
                        <MultipleSelect
                          label={i18n.t("form.restaurantPurpose")}
                          icon="purpose"
                          name="purpose"
                          field="purpose"
                          options={restaurantPurposeOptions}
                          classNamePrefix="select"
                          onChange={(option) =>
                            setFieldValue(
                              "purpose",
                              option.map((item) => item.value)
                            )
                          }
                          onBlur={handleBlur}
                          placeholder={i18n.t("placeholder.select")}
                          className="form-group"
                          value={values.purpose}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-100 box-button-footer">
                <Button variant="light" className="w-25 button-no-style" onClick={() => handleResetForm()}>
                  クリア
                </Button>
                <ButtonSubmit
                  disabled={!_isEmpty(errors)}
                  isLoading={isLoading}
                  className="w-75 btn-submit btn-submit-multiple-select border-radius-4px"
                  btnName={i18n.t("form.buttonComplete")}
                />
              </div>
            </form>
          );
        }}
      </Formik>
    </>
  );
};

export default SearchForm;
