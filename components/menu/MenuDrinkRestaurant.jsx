import React from "react";
import CommonImage from "../common/CommonImage";
import Helper from "../../utils/helpers";
import constants from "../../utils/constants";

export default function MenuDrinkRestaurant(props) {
  const { courseInfo } = props;
  return (
    <div className="row mt-4 course-menu pb-3">
      <div className="col-7 px-0">
        <div>
          <b className="fo-14">{courseInfo.courseName.trim()}</b>
        </div>
        <div className="my-1 text-color-3a">{courseInfo.courseDetail}</div>
        <div className="d-flex align-self-center">
          <span className="old-price">{Helper.formatCurrencyVND(courseInfo.coursePrice)}</span>
          <i className="glyphicon icon-16 arrow-right-16 cursor-pointer mx-1" />
          <b>{Helper.priceAfterDiscountVND(courseInfo.coursePrice)} VND</b>
          <span className="percent-discount ms-2">{constants.PRICE_PERCENT_DISCOUNT * 100}% OFF</span>
        </div>
      </div>
      <div className="col-5 px-0 course-right">
        <div className="course-img">
          <CommonImage src={courseInfo.courseImage[0]} layout="fill" alt="" />
        </div>
      </div>
    </div>
  );
}
