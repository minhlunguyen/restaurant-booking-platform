import { Formik } from "formik";
import { validationEditProfile } from "utils/validation/user";
import { useDispatch, useSelector } from "react-redux";
import { userProfileUpdateRequest } from "redux/actions/userAction";
import DatePicker, { registerLocale } from "react-datepicker";
import Select from "react-select";
import "react-datepicker/dist/react-datepicker.css";
import PropTypes from "prop-types";
import helpers from "utils/helpers";
import constants from "utils/constants";
import i18n from "i18n";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _toString from "lodash/toString";
import _omit from "lodash/omit";
import ButtonSubmit from "../common/ButtonSubmit";
import React, { useEffect, useState } from "react";
import moment from "moment-timezone";
import ja from "date-fns/locale/ja"; // the locale you want

const ProfileForm = (props) => {
  registerLocale("ja", ja);
  const { data } = props;
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const { userProfile } = useSelector((state) => state.user);

  const genderConstants = constants.GENDER_OPTION;
  const genderOptions = Object.keys(genderConstants).map((value) => {
    return { value: value, label: genderConstants[value] };
  });

  const employeeStatusConstants = constants.EMPLOYEE_STATUS;
  const employeeStatusOptions = Object.keys(employeeStatusConstants).map((value) => {
    return { value: value, label: employeeStatusConstants[value] };
  });

  const jobTitleConstants = constants.EMPLOYEE_JOBTITLE;
  const jobTitleOptions = Object.keys(jobTitleConstants).map((value) => {
    return { value: value, label: jobTitleConstants[value] };
  });

  useEffect(() => {
    if (!_isEmpty(data)) {
      setIsLoading(false);
    }
  }, [data]);

  useEffect(() => {
    setIsLoading(userProfile.loading);
  }, [userProfile]);

  return (
    <>
      <Formik
        initialValues={{
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          gender: _toString(data.gender) || "",
          dayOfBirth: data.dayOfBirth || "",
          phone: data.phone || "",
          employeeStatus: data.employeeStatus || "",
          jobTitle: data.jobTitle || "",
          location: data.location || "",
          email: data.email || ""
        }}
        onSubmit={(values) => {
          const dataPost = {
            ...values,
            gender: parseInt(values.gender)
          };
          dispatch(userProfileUpdateRequest(_omit(dataPost, ["email"])));
          setIsLoading(true);
        }}
        validationSchema={validationEditProfile}
      >
        {(props) => {
          const { values, touched, errors, handleChange, handleBlur, handleSubmit, setFieldValue } = props;
          return (
            <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
              <div className="card">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="row gutters form-profile">
                      <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-6">
                        <div className="form-group">
                          <label className="input-required" htmlFor="lastName">
                            {i18n.t("form.lastName")}
                          </label>
                          <input
                            name="lastName"
                            type="text"
                            placeholder={i18n.t("placeholder.lastNameEx")}
                            value={values.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.lastName && touched.lastName && "error"}
                          />
                          {errors.lastName && touched.lastName && (
                            <div className="input-feedback">{errors.lastName}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-6 col-lg-6 col-md-6 col-sm-6 col-6">
                        <div className="form-group">
                          <label className="input-required" htmlFor="firstName">
                            {i18n.t("form.firstName")}
                          </label>
                          <input
                            name="firstName"
                            type="text"
                            placeholder={i18n.t("placeholder.firstNameEx")}
                            value={values.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.firstName && touched.firstName && "error"}
                          />
                          {errors.firstName && touched.firstName && (
                            <div className="input-feedback">{errors.firstName}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label className="input-required" htmlFor="gender">
                            {i18n.t("form.gender.title")}
                          </label>
                          <Select
                            instanceId="gender"
                            value={
                              values.gender ? genderOptions.filter((option) => option.value === values.gender) : ""
                            }
                            name="gender"
                            options={genderOptions}
                            placeholder={i18n.t("placeholder.select")}
                            className="basic-select"
                            classNamePrefix="select"
                            onChange={(option) => setFieldValue("gender", _get(option, "value", ""))}
                            onBlur={handleBlur}
                          />
                          {errors.gender && touched.gender && (
                            <div className="input-feedback input-feedback-select">{errors.gender}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <div className="form-group position-relative">
                          <label className="input-required" htmlFor="dayOfBirth">
                            {i18n.t("form.dayOfBirth")}
                          </label>
                          <DatePicker
                            locale="ja"
                            name="dayOfBirth"
                            popperPlacement="top-start"
                            dateFormat="yyyy/MM/dd"
                            peekNextMonth
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            placeholderText={i18n.t("placeholder.select")}
                            selected={values.dayOfBirth ? new Date(helpers.parseDatetimeData(values.dayOfBirth)) : ""}
                            className={errors.dayOfBirth && touched.dayOfBirth && "error"}
                            maxDate={moment().add(-1, "days").toDate()}
                            onChange={(e) => {
                              setFieldValue("dayOfBirth", e);
                            }}
                            onBlur={handleBlur}
                          />
                          <span className="reveal input-group-btn">
                            <i className="glyphicon calendar" />
                          </span>
                          {errors.dayOfBirth && touched.dayOfBirth && (
                            <div className="input-feedback">{errors.dayOfBirth}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <div className="form-group">
                          <label className="input-required" htmlFor="phone">
                            {i18n.t("form.phoneNumber")}
                          </label>
                          <input
                            name="phone"
                            type="text"
                            placeholder={i18n.t("placeholder.phoneEx")}
                            value={values.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.phone && touched.phone && "error"}
                          />
                          {errors.phone && touched.phone && <div className="input-feedback">{errors.phone}</div>}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="employeeStatus">{i18n.t("form.employeeStatus")}</label>
                          <Select
                            instanceId="employeeStatus"
                            value={
                              values.employeeStatus
                                ? employeeStatusOptions.filter((option) => option.value === values.employeeStatus)
                                : ""
                            }
                            name="employeeStatus"
                            options={employeeStatusOptions}
                            placeholder={i18n.t("placeholder.select")}
                            className="basic-select"
                            classNamePrefix="select"
                            onChange={(option) => setFieldValue("employeeStatus", _get(option, "value", ""))}
                            onBlur={handleBlur}
                          />
                          {errors.employeeStatus && touched.employeeStatus && (
                            <div className="input-feedback">{errors.employeeStatus}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="jobTitle" className="input-required">
                            {i18n.t("form.jobTitle")}
                          </label>
                          <Select
                            instanceId="jobTitle"
                            value={
                              values.jobTitle
                                ? jobTitleOptions.filter((option) => option.value === values.jobTitle)
                                : ""
                            }
                            name="jobTitle"
                            options={jobTitleOptions}
                            placeholder={i18n.t("placeholder.select")}
                            className="basic-select"
                            classNamePrefix="select"
                            onChange={(option) => setFieldValue("jobTitle", _get(option, "value", ""))}
                            onBlur={handleBlur}
                          />
                          {errors.jobTitle && touched.jobTitle && (
                            <div className="input-feedback">{errors.jobTitle}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <div className="form-group">
                          <label htmlFor="location">{i18n.t("form.location")}</label>
                          <input
                            name="location"
                            type="text"
                            placeholder={i18n.t("placeholder.cityEx")}
                            value={values.location}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.location && touched.location && "error"}
                          />
                          {errors.location && touched.location && (
                            <div className="input-feedback">{errors.location}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <div className="form-group">
                          <label htmlFor="email">{i18n.t("form.email")}</label>
                          <input
                            name="email"
                            type="text"
                            placeholder={i18n.t("placeholder.emailEx")}
                            value={values.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={errors.email && touched.email && "error"}
                            disabled
                          />
                          {errors.email && touched.email && <div className="input-feedback">{errors.email}</div>}
                        </div>
                      </div>
                    </div>
                    <div className="row gutters">
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <ButtonSubmit
                          disabled={!_isEmpty(errors)}
                          isLoading={isLoading}
                          btnName={i18n.t("form.buttonComplete")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          );
        }}
      </Formik>
    </>
  );
};

ProfileForm.propTypes = {
  data: PropTypes.object.isRequired
};

export default ProfileForm;
