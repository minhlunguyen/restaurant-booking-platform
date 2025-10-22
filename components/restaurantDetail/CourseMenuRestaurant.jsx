import React, { useState } from "react";
import CommonImage from "../common/CommonImage";
import Helper from "utils/helpers";
import constants from "utils/constants";

export default function CourseMenuRestaurant(props) {
  const { courseInfo, handleShow } = props;
  const handleShowModal = () => {
    if (handleShow) {
      handleShow();
    }
  };
  return (
    <div className="row mt-4 item-menu po-course pb-3 text-break" onClick={handleShowModal}>
      <div className="col-7 px-0">
        <div>
          <b className="fo-14 break-word-wrap">{courseInfo.courseName.trim()}</b>
        </div>
        <div className="my-1 text-color-3a break-word-wrap">{courseInfo.courseDetail}</div>
        <div className="d-flex align-self-center">
          <span className="old-price">{Helper.formatCurrencyVND(courseInfo.coursePrice)}</span>
          <i className="glyphicon icon-16 arrow-right-16 cursor-pointer mx-1" />
          <b>{Helper.priceAfterDiscountVND(courseInfo.coursePrice)} VND</b>
          <span className="percent-discount ms-2">{constants.PRICE_PERCENT_DISCOUNT * 100}% OFF</span>
        </div>
      </div>
      <div className="col-5 px-0 course-right">
        <div className="course-img">
          <CommonImage src={courseInfo.courseImage[0]} layout="fill" objectFit="cover" />
        </div>
      </div>
    </div>
  );
}
