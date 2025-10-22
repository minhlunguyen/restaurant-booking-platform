import React from "react";
import CommonImage from "../common/CommonImage";
import { HOME_PAGE } from "config/AllLink";
import constants from "utils/constants";
import helpers from "../../utils/helpers";

export default function TopPageArea(props) {
  const { area } = props;
  const handleFilterArea = (index) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_restaurant_list,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.search_by_area
      }
    });
    const arrStrArea = constants.AREA_TOP_FILTER_VALUE[index];
    window.location.href = HOME_PAGE + "?area=" + arrStrArea;
  };
  const handleResetFilterArea = () => {
    window.location.href = HOME_PAGE;
  };
  const areaSelect = (value) => {
    if (area && area.includes(value)) {
      return true;
    }
    return false;
  };
  return (
    <div className="row">
      <div className="col-12 px-3 mb-3">
        <b className="fo-24">エリアから探す</b>
      </div>
      <div className="col-8 ps-3 pe-2">
        <div
          className={`position-relative left-img ${
            areaSelect(constants.AREA_TOP_FILTER_VALUE[0]) ? "area-select" : ""
          }`}
          onClick={() => handleFilterArea(0)}
        >
          <CommonImage src="/images/area-1.jpg" layout="fill" objectFit="contain" alt="" />
          <span className="text-center-div">{constants.AREA_TOP_FILTER_NAME[0]}</span>
        </div>
      </div>
      <div className="col-4 pe-3 ps-0 mb-3">
        <div
          className={`position-relative right-img ${
            areaSelect(constants.AREA_TOP_FILTER_VALUE[1]) ? "area-select" : ""
          }`}
          onClick={() => handleFilterArea(1)}
        >
          <CommonImage width={1} height={1} src="/images/area-2.jpg" layout="fill" objectFit="contain" alt="" />
          <span className="text-center-div">{constants.AREA_TOP_FILTER_NAME[1]}</span>
        </div>
      </div>
      <div className="col-4 ps-3 pe-0">
        <div
          className={`position-relative right-img ${
            areaSelect(constants.AREA_TOP_FILTER_VALUE[2]) ? "area-select" : ""
          }`}
          onClick={() => handleFilterArea(2)}
        >
          <CommonImage width={1} height={1} src="/images/area-3.jpg" layout="fill" objectFit="contain" alt="" />
          <span className="text-center-div">{constants.AREA_TOP_FILTER_NAME[2]}</span>
        </div>
      </div>
      <div className="col-4 ps-2 pe-2">
        <div
          className={`position-relative right-img ${
            areaSelect(constants.AREA_TOP_FILTER_VALUE[3]) ? "area-select" : ""
          }`}
          onClick={() => handleFilterArea(3)}
        >
          <CommonImage width={1} height={1} src="/images/area-4.jpg" layout="fill" objectFit="contain" alt="" />
          <span className="text-center-div">{constants.AREA_TOP_FILTER_NAME[3]}</span>
        </div>
      </div>
      <div className="col-4 ps-0 pe-3 mb-3">
        <div
          className={`position-relative right-img ${
            areaSelect(constants.AREA_TOP_FILTER_VALUE[4]) ? "area-select" : ""
          }`}
          onClick={() => handleFilterArea(4)}
        >
          <CommonImage width={1} height={1} src="/images/area-5.jpg" layout="fill" objectFit="contain" alt="" />
          <span className="text-center-div">{constants.AREA_TOP_FILTER_NAME[4]}</span>
        </div>
      </div>
      <div className="col-12 ps-3">
        <span
          className={`item-tag me-2 ${areaSelect(constants.AREA_TOP_FILTER_VALUE[5]) ? "area-select" : ""}`}
          onClick={() => handleFilterArea(5)}
        >
          {constants.AREA_TOP_FILTER_NAME[5]}
        </span>
        <span
          className={`item-tag me-2 ${areaSelect(constants.AREA_TOP_FILTER_VALUE[6]) ? "area-select" : ""}`}
          onClick={() => handleFilterArea(6)}
        >
          {constants.AREA_TOP_FILTER_NAME[6]}
        </span>
        <span
          className={`item-tag ${areaSelect(constants.AREA_TOP_FILTER_VALUE[7]) ? "area-select" : ""}`}
          onClick={() => handleFilterArea(7)}
        >
          {constants.AREA_TOP_FILTER_NAME[7]}
        </span>

        {area && (
          <span className="item-tag ms-2" onClick={() => handleResetFilterArea()}>
            すべて
          </span>
        )}
      </div>
    </div>
  );
}
