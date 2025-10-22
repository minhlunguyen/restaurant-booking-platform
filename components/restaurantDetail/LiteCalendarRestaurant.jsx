import React from "react";
import moment from "moment-timezone";
import constants from "utils/constants";
import helpers from "utils/helpers";
import Router from "next/router";
import { BOOKING_STEP_1 } from "../../config/AllLink";

export default function LiteCalendarRestaurant(props) {
  let { dataCalender, restaurantId } = props;
  const handleBooking = (keyItem) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.start_booking,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.home_page,
        restaurant_id: restaurantId
      }
    });
    Router.push(BOOKING_STEP_1 + "?restaurantId=" + restaurantId + "&visitingDate=" + moment().year() + "/" + keyItem);
  };
  dataCalender = [helpers.formatRecommendDate(dataCalender)];
  let html = "";
  return (
    <div className="row px-0">
      {dataCalender &&
        Object.keys(dataCalender).map((key) => {
                // eslint-disable-line
          html = Object.keys(dataCalender[key]).map((keyItem) => {
            return (
              <div
                key={keyItem}
                className="p-2 calender-item lite-calender-item d-flex flex-column align-items-center mb-1"
                onClick={() => (dataCalender[key][keyItem] ? handleBooking(keyItem) : "")}
              >
                <div>
                  {moment(keyItem, constants.MOMENT_FORMAT.MONTH_DAY_SLASH).format(
                    constants.MOMENT_FORMAT.MONTH_DAY_SLASH_VN
                  )}
                </div>
                <div className="mt-1">
                  <i
                    className={`glyphicon icon-menu cursor-pointer ${
                      dataCalender[key][keyItem] ? "icon-circle" : "icon-dash"
                    }`}
                  />
                </div>
              </div>
            );
          });
          return (
            <div
              key={`result_${restaurantId}`}
              className="d-flex px-0 flex-row list-item-calender horizontal-scrollable"
            >
              {html}
            </div>
          );
        })}
    </div>
  );
}
