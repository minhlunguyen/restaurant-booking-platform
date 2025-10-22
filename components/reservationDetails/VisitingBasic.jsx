import React from "react";
import _isEmpty from "lodash/isEmpty";
import _join from "lodash/join";
import _indexOf from "lodash/indexOf";
import helpers from "utils/helpers";
import constants from "utils/constants";

export default function VisitingBasic({ entity, restaurantInfo, ...props }) {
  if (_isEmpty(entity)) {
    entity = {
      visitingDate: "",
      visitingTime: "",
      numberOfVisitors: 0
    };
  }
  if (_isEmpty(restaurantInfo)) {
    restaurantInfo = {
      checkPoint: []
    };
  }

  return (
    <section className="row section-box basic-visiting">
      <ul>
        <li className="icon calendar">{helpers.formatVistingDate(entity, true, false, false, true)}</li>
        <li className="icon clock">{helpers.formatVistingDate(entity, false, true, false)}</li>
        <li className="icon people">{entity.numberOfVisitors}名</li>
      </ul>
      <ul>
        <li className="icon seat">{constants.SEAT_TYPE[entity.seatType]}</li>
        {!_isEmpty(helpers.removeCheckPointNegative(helpers.getOnlyCheckPointSmoking(restaurantInfo.checkPoint))) && (
          <li className="icon smoke">
            {_join(helpers.removeCheckPointNegative(helpers.getOnlyCheckPointSmoking(restaurantInfo.checkPoint)), ", ")}
          </li>
        )}
      </ul>
    </section>
  );
}
