import React, { useState } from "react";
import Router from "next/router";
import { BOOKING_STEP_1 } from "config/AllLink";
import moment from "moment-timezone";
import helpers from "utils/helpers";
import constants from "utils/constants";

export default function CalendarRestaurant(props) {
  const { dataCalender, restaurantInfo } = props;
  const [hidden, setHidden] = useState(true);
  const year = moment().year();

  let html = "";
  const handleShow = () => {
    setHidden(!hidden);
  };
  const handleBooking = (keyItem) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.start_booking,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.restaurant_profile,
        restaurant_id: restaurantInfo._id
      }
    });
    Router.push(
      BOOKING_STEP_1 + "?restaurantId=" + restaurantInfo._id + "&visitingDate=" + moment().year() + "/" + keyItem
    );
  };
  return (
    <div className="row mt-2 py-3 bg-gray">
      <div className="d-flex flex-row justify-content-between day-name">
        <div className="p-2">月</div>
        <div className="p-2">火</div>
        <div className="p-2">水</div>
        <div className="p-2">木</div>
        <div className="p-2">金</div>
        <div className="p-2">土</div>
        <div className="p-2">日</div>
      </div>
      {dataCalender &&
        Object.keys(dataCalender).map((key) => {
                // eslint-disable-line
          html = Object.keys(dataCalender[key]).map((keyItem) => {
            if (
              moment(keyItem + "/" + year)
                .add(1, "days")
                .isBefore(moment())
            ) {
              return (
                <div
                  key={keyItem}
                  className={`p-2 calender-item d-flex flex-column align-items-center px-0 item-day-disable`}
                >
                  <div>{keyItem}</div>
                  <div className="mt-1">
                    <i className="glyphicon icon-16 icon-dash" />
                  </div>
                </div>
              );
            }
            return (
              <div
                key={keyItem}
                className={`p-2 calender-item d-flex flex-column align-items-center px-0 ${
                  dataCalender[key][keyItem] ? "item-day-enable" : "item-day-disable"
                }${key > 1 && hidden ? " d-none" : ""}`}
                onClick={() => (dataCalender[key][keyItem] ? handleBooking(keyItem) : "")}
              >
                <div>{keyItem}</div>
                <div className="mt-1">
                  <i
                    className={`glyphicon icon-16 ${
                      dataCalender[key][keyItem] ? "cursor-pointer icon-circle" : "icon-dash"
                    }`}
                  />
                </div>
              </div>
            );
          });
          return (
            <div key={key}>
              <div className="d-flex px-0 flex-row justify-content-between list-item-calender">{html}</div>
              {key == 3 ? (
                <div className="d-flex px-0 flex-row justify-content-between list-item-calender">
                  <div
                    onClick={handleShow}
                    className="p-0 calender-item calendar-show-more flex-fill d-flex flex-column align-items-center"
                  >
                    <i className={`glyphicon cursor-pointer icon-20 ${hidden ? "arrow-down" : "arrow-up"} `}></i>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>
          );
        })}
    </div>
  );
}
