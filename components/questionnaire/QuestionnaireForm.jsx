import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { validationQuestionnaire } from "utils/validation/user";
import { postCreateQuestionnaireRequest } from "redux/actions/questionnaireAction";
import helpers from "utils/helpers";
import constants from "utils/constants";
import i18n from "i18n";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import React, { useEffect, useState } from "react";
import "react-calendar/dist/Calendar.css";
import { useRouter } from "next/router";
import ButtonSubmit from "components/common/ButtonSubmit";
import dynamic from "next/dynamic";
const SliderStep = dynamic(import("components/common/SliderStep"), { ssr: false });
import FeedbackFormRadio from "components/questionnaire/FeedbackFormRadio";
import Select from "react-select";
import { HOME_PAGE } from "config/AllLink";

const QuestionnaireForm = (props) => {
  const { reservationInfo } = props;
  const dispatch = useDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [atmosphereIndex, setAtmosphereIndex] = useState(0);
  const [countFeedback, setCountFeedback] = useState(0);
  const handleAtmosphereIndexChange = (index) => {
    setAtmosphereIndex(index);
  };

  const [understandingGuestLevelIndex, setUnderstandingGuestLevelIndex] = useState(0);
  const handleUnderstandingGuestLevelIndexChange = (index) => {
    setUnderstandingGuestLevelIndex(index);
  };

  const ageConstants = constants.QUESTIONNAIRE_AGE_OPTION;
  const ageOptions = Object.keys(ageConstants).map((value) => {
    return { value: value, label: ageConstants[value] };
  });

  const meetingFrequencyOptions = constants.QUESTIONNAIRE_MEETINGFREQUENCY_OPTION;

  const { createQuestionnaire } = useSelector((state) => state.questionnaire);
  useEffect(() => {
    const responseData = _get(createQuestionnaire, "data", {});
    setIsLoading(createQuestionnaire.loading);
    if (!_isEmpty(responseData)) {
      router.push(HOME_PAGE).then((r) => helpers.toastify(i18n.t("message.sendQuestionnaireSuccess"), "success"));
    }
  }, [createQuestionnaire, router]);

  return (
    <>
      <Formik
        enableReinitialize={true}
        initialValues={{
          recommendation: null,
          atmosphere: 0,
          privacy: null,
          staffManners: null,
          staffAttentiveness: null,
          foodQuantity: null,
          foodLevel: null,
          mainGuestAge: null,
          understandingGuestLevel: 0,
          rating: null,
          meetingFrequency: "",
          feedback: ""
        }}
        onSubmit={(values) => {
          const dataFeedback = {
            ...values,
            reservationId: reservationInfo._id,
            restaurantId: reservationInfo.restaurantId,
            companyId: reservationInfo.companyId,
            visitingDate: reservationInfo.visitingDate,
            foodLevel: parseInt(values.foodLevel),
            foodQuantity: parseInt(values.foodQuantity),
            mainGuestAge: parseInt(values.mainGuestAge),
            privacy: parseInt(values.privacy),
            staffAttentiveness: parseInt(values.staffAttentiveness),
            staffManners: parseInt(values.staffManners),
            meetingFrequency: parseInt(values.meetingFrequency),
            atmosphere: parseInt(values.atmosphere) + 1,
            understandingGuestLevel: parseInt(values.understandingGuestLevel) + 1
          };
          setIsLoading(true);
          dispatch(postCreateQuestionnaireRequest(dataFeedback));
        }}
        validationSchema={validationQuestionnaire}
      >
        {(props) => {
          const { values, touched, errors, handleBlur, handleSubmit, handleChange, handleReset, setFieldValue } = props;
          return (
            <form onSubmit={handleSubmit} style={{ maxWidth: "100%" }}>
              <div className="card">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="row gutters">
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mt-3 mb-3">
                        <h6>レストランの評価：</h6>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="recommendation">このお店をどの程度、友人や同僚に勧めたいですか？</label>
                          <div className="btn-group voteBox" role="group" aria-label="Basic radio toggle button group">
                            {(() => {
                              let input = [];
                              for (let i = 0; i <= 10; i++) {
                                input.push(
                                  <>
                                    <input
                                      type="radio"
                                      className="btn-check input-point-ladder"
                                      name="recommendation"
                                      id={`recommendation${i}`}
                                      autoComplete="off"
                                      onClick={() => setFieldValue("recommendation", i)}
                                    />
                                    <label
                                      className="btn btn-outline-primary point-ladder"
                                      htmlFor={`recommendation${i}`}
                                    >
                                      {i}
                                    </label>
                                  </>
                                );
                              }
                              return input;
                            })()}
                          </div>
                          <div className="feedback-text">
                            <span>全く勧めいない</span>
                            <span className="feedback-text-right">強く勧める</span>
                          </div>
                          {errors.recommendation && touched.recommendation && (
                            <div className="input-feedback mt-1">{errors.recommendation}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="atmosphere">お店の雰囲気はいかがでしたか？</label>
                          <SliderStep
                            onChange={(value) => {
                              setFieldValue("atmosphere", value);
                              handleAtmosphereIndexChange(value);
                            }}
                            currentIndex={atmosphereIndex}
                            name="atmosphere"
                            defaultValue={values.atmosphere}
                          />
                          <div className="feedback-text">
                            <span className="ms-3">カジュアル</span>
                            <span className="feedback-text-right">フォーマル</span>
                          </div>
                          {errors.atmosphere && touched.atmosphere && (
                            <div className="input-feedback mt-1">{errors.atmosphere}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="privacy">プライバシーは保たれていましたか？</label>
                          <FeedbackFormRadio name="privacy" onChange={handleChange} />
                          <div className="feedback-text">
                            <span className="">全く保たれていなかった</span>
                            <span className="feedback-text-right">とてもよく保たれていた</span>
                          </div>
                          {errors.privacy && touched.privacy && (
                            <div className="input-feedback mt-1">{errors.privacy}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="staffManners">スタッフの接客マナーはいかがでしたか？</label>
                          <FeedbackFormRadio name="staffManners" onChange={handleChange} />
                          <div className="feedback-text">
                            <span className="">全くよくなかった</span>
                            <span className="feedback-text-right">とてもよかった</span>
                          </div>
                          {errors.staffManners && touched.staffManners && (
                            <div className="input-feedback mt-1">{errors.staffManners}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="staffAttentiveness">スタッフの気配りはいかがでしたか？</label>
                          <FeedbackFormRadio name="staffAttentiveness" onChange={handleChange} />
                          <div className="feedback-text">
                            <span className="">全くよくなかった</span>
                            <span className="feedback-text-right">とてもよかった</span>
                          </div>
                          {errors.staffAttentiveness && touched.staffAttentiveness && (
                            <div className="input-feedback mt-1">{errors.staffAttentiveness}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="foodQuantity">料理の量はいかがでしたか？</label>
                          <FeedbackFormRadio name="foodQuantity" onChange={handleChange} />
                          <div className="feedback-text">
                            <span className="">全く満足していない</span>
                            <span className="feedback-text-right">とても満足している</span>
                          </div>
                          {errors.foodQuantity && touched.foodQuantity && (
                            <div className="input-feedback mt-1">{errors.foodQuantity}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="foodLevel">お料理の味はいかがでしたか？</label>
                          <FeedbackFormRadio name="foodLevel" onChange={handleChange} />
                          <div className="feedback-text">
                            <span className="">全く満足していない</span>
                            <span className="feedback-text-right">とても満足している</span>
                          </div>
                          {errors.foodLevel && touched.foodLevel && (
                            <div className="input-feedback mt-1">{errors.foodLevel}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="row-full">
                      <hr size="18" color="#e9e9e9" style={{ opacity: 0.035 }} />
                    </div>
                    <div className="row gutters">
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <h6>会食状況：</h6>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="mainGuestAge">会食相手(主賓)の年代をお選びください</label>
                          <Select
                            instanceId="mainGuestAge"
                            value={
                              values.mainGuestAge
                                ? ageOptions.filter((option) => option.value === values.mainGuestAge)
                                : ""
                            }
                            name="mainGuestAge"
                            options={ageOptions}
                            placeholder={i18n.t("placeholder.select")}
                            className="basic-select"
                            classNamePrefix="select"
                            onChange={(option) => setFieldValue("mainGuestAge", _get(option, "value", ""))}
                            onBlur={handleBlur}
                          />
                          {errors.mainGuestAge && touched.mainGuestAge && (
                            <div className="input-feedback mt-1">{errors.mainGuestAge}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="meetingFrequency">会食相手(主賓)とはどのような関係性ですか？</label>
                          {(() => {
                            let meetingFrequencyInput = [];
                            Object.entries(meetingFrequencyOptions).forEach(([key, value]) => {
                              meetingFrequencyInput.push(
                                <div className="form-check mb-1">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    name="meetingFrequency"
                                    value={key}
                                    onChange={handleChange}
                                    id={`meetingFrequency_${key}`}
                                    style={{ marginLeft: "-1.55em" }}
                                  />
                                  <label className="form-check-label" htmlFor={`meetingFrequency_${key}`}>
                                    {value}
                                  </label>
                                </div>
                              );
                            });
                            return meetingFrequencyInput;
                          })()}
                          {errors.meetingFrequency && touched.meetingFrequency && (
                            <div className="input-feedback mt-1">{errors.meetingFrequency}</div>
                          )}
                        </div>
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-4">
                        <div className="form-group">
                          <label htmlFor="understandingGuestLevel">会食相手(主賓)の理解度どの程度ですか？</label>
                          <SliderStep
                            onChange={(value) => {
                              setFieldValue("understandingGuestLevel", value);
                              handleUnderstandingGuestLevelIndexChange(value);
                            }}
                            currentIndex={understandingGuestLevelIndex}
                            name="understandingGuestLevel"
                            defaultValue={values.understandingGuestLevel}
                          />
                          <div className="feedback-text">
                            <span className="ms-4 px-2">浅い</span>
                            <span className="feedback-text-right me-4">深い</span>
                          </div>
                          {errors.understandingGuestLevel && touched.understandingGuestLevel && (
                            <div className="input-feedback mt-1">{errors.understandingGuestLevel}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="row-full">
                      <hr size="18" color="#e9e9e9" style={{ opacity: 0.035 }} />
                    </div>
                    <div className="row gutters mb-4">
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 mb-5">
                        <div className="form-group">
                          <div className="align-items-center zone-rating">
                            <div className="row">
                              <div className="zone-rating-text col-8 pe-0">
                                <div className="text-label">
                                  <label htmlFor="rating">今回の会食はうまくいきましたか？</label>
                                </div>
                              </div>
                              <div className="col-4">
                                <div className="box-rating">
                                  <div className="questionnaire-rating">
                                    <i
                                      className={`glyphicon ${
                                        values.rating === 1 ? "icon-liked-outline" : "icon-like-outline"
                                      } cursor-pointer`}
                                      onClick={() => {
                                        setFieldValue("rating", 1);
                                      }}
                                    />
                                  </div>
                                  <div className="questionnaire-rating">
                                    <i
                                      className={`glyphicon ${
                                        values.rating === 0 ? "icon-disliked-outline" : "icon-dislike-outline"
                                      } cursor-pointer`}
                                      onClick={() => {
                                        setFieldValue("rating", 0);
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {errors.rating && touched.rating && <div className="input-feedback mt-4">{errors.rating}</div>}
                      </div>
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <div className="form-group">
                          <label htmlFor="feedback">フリーコメント</label>
                          <textarea
                            name="feedback"
                            placeholder="オプション"
                            value={values.feedback}
                            onChange={(e) => {
                              const feedbackLength = e.target.value.length;
                              if (feedbackLength > 1000) {
                                return false;
                              }
                              setFieldValue("feedback", e.target.value);
                              setCountFeedback(feedbackLength);
                            }}
                            onBlur={handleBlur}
                            className={errors.feedback && touched.feedback && "error"}
                            rows="4"
                            style={{ height: "auto" }}
                          />
                          {errors.feedback && touched.feedback && (
                            <div className="input-feedback mt-1">{errors.feedback}</div>
                          )}
                        </div>
                        <div className="limit-feedback float-end">{countFeedback}/1000</div>
                      </div>
                    </div>
                    <div className="row gutters">
                      <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12">
                        <ButtonSubmit disabled={!_isEmpty(errors)} isLoading={isLoading} btnName="送信" />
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

export default QuestionnaireForm;
