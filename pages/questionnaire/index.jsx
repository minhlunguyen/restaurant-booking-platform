import React, { useEffect, useState } from "react";
import { getQuestionnaireCheckReservationRequest } from "redux/actions/questionnaireAction";
import { useDispatch, useSelector } from "react-redux";
import { HOME_PAGE } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Router, { useRouter } from "next/router";
import Loading from "components/common/Loading";
import BackgroundTop from "components/common/BackgroundTop";
import SliderCustom from "components/common/SliderCustom";
import QuestionnaireForm from "components/questionnaire/QuestionnaireForm";
import constants from "utils/constants";

const QuestionnairePage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [reservationInfo, setReservationInfo] = useState({});
  const { id } = router.query;

  useEffect(() => {
    if (!router.isReady) return;
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    } else {
      dispatch(
        getQuestionnaireCheckReservationRequest({
          id: id
        })
      );
    }
  }, [router, dispatch, id]);

  const { questionnaireCheckReservation } = useSelector((state) => state.questionnaire);
  useEffect(() => {
    const responseData = _get(questionnaireCheckReservation, "data", {});
    if (!_isEmpty(responseData.error)) {
      router.push(HOME_PAGE);
    } else {
      setReservationInfo(_get(responseData, "data", {}));
    }
  }, [questionnaireCheckReservation, router]);

  return (
    <>
      {!_isEmpty(reservationInfo) ? (
        <div className="container questionnaire-page">
          <div className="row">
            <BackgroundTop label="アンケート" link={HOME_PAGE} />
            <div className="px-0">
              <SliderCustom
                title={reservationInfo?.restaurantInfo?.name || ""}
                img={reservationInfo?.restaurantInfo?.photos || constants.SLIDER_TOP_IMG}
              />
            </div>
            <div className="col-12 d-flex justify-content-center">
              <div className="modal-form">
                <QuestionnaireForm reservationInfo={reservationInfo} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="d-flex justify-content-center loading">
          <Loading />
        </div>
      )}
    </>
  );
};

export default QuestionnairePage;
