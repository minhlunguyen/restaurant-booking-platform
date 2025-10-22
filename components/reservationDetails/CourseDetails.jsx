import React from "react";
import _isEmpty from "lodash/isEmpty";
import helpers from "utils/helpers";
import CommonImage from "components/common/CommonImage";

export default function CourseDetails({ bookingInfo = {}, courseInfo, quantity, ...props }) {
  if (_isEmpty(courseInfo)) {
    courseInfo = {
      courseImage: [],
      courseName: "",
      coursePrice: 0
    };
  }

  let img = "/no-picture.png";
  if (!_isEmpty(courseInfo.courseImage)) {
    img = courseInfo.courseImage[0];
  }
  const itemPrice = bookingInfo?.coursePrice ? bookingInfo?.coursePrice : courseInfo?.coursePrice;
  return (
    <section className="section-box course-detail">
      <div className="icon">メニュー</div>
      <div className="item row">
        <div className="left">
          <CommonImage src={img} alt={courseInfo.courseName} layout="responsive" width="3x" height="2x" />
        </div>
        <div className="right">
          <h3>{courseInfo.courseName}</h3>
          <ul>
            <li>{quantity}名 x</li>
            <li>{helpers.formatCurrencyJPY(itemPrice)}円</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
