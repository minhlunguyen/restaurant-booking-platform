import React from "react";
import moment from "moment-timezone";
import constants from "utils/constants";
import ButtonSubmit from "../common/ButtonSubmit";
import i18n from "i18n";
import { SEARCH_RESULT_LINK } from "config/AllLink";
import { useRouter } from "next/router";
import helpers from "utils/helpers";

export default function SearchBooking(props) {
  const { handleShow } = props;
  const router = useRouter();
  const tomorrowDay = moment(new Date()).add(1, "days");
  const handleResultSearch = () => {
    const dataSearch = {
      time: constants.BOOKING_DEFAULT_TIME,
      date: moment().add("days", 1).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME),
      dateUTC: helpers.convertToUTCZero(
        moment().add("days", 1).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME),
        constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME
      ),
      numberOfPeople: 1
    };
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_restaurant_list,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.search
      }
    });

    router.push({
      pathname: SEARCH_RESULT_LINK,
      query: dataSearch
    });
  };
  return (
    <div className="box-search-info mt-4">
      <div className="row row-search cursor-pointer" onClick={handleShow}>
        <div className="col-6 d-flex justify-content-center p-0 border-right">
          <i className="glyphicon icon-20 area me-1" />
          <span className="search-value w-75">すべて</span>
        </div>
        <div className="col-6 d-flex justify-content-center p-0">
          <i className="glyphicon icon-20 purpose me-1" />
          <span className="search-value w-75">すべて</span>
        </div>
      </div>
      <div className="row row-search cursor-pointer" onClick={handleShow}>
        <div className="col-4 d-flex justify-content-center p-0 border-right">
          <i className="glyphicon icon-20 calendar me-2" />
          <span className="search-value">
            {tomorrowDay.format(constants.MOMENT_FORMAT.MONTH_DAY_SLASH)}(
            {constants.DAY_OF_WEEK_VN[tomorrowDay.weekday()]})
          </span>
        </div>
        <div className="col-4 d-flex justify-content-center p-0 border-right">
          <i className="glyphicon icon-20 clock me-2" />
          <span className="search-value">{constants.BOOKING_DEFAULT_TIME}</span>
        </div>
        <div className="col-4 d-flex justify-content-center p-0">
          <i className="glyphicon icon-20 guest me-2" />
          <span className="search-value">1名</span>
        </div>
      </div>
      <ButtonSubmit onClick={() => handleResultSearch()} className="btn btn-submit" btnName={i18n.t("form.search")} />
    </div>
  );
}
