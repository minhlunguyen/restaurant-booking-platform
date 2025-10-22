import React from "react";
import _isEmpty from "lodash/isEmpty";
import helpers from "utils/helpers";

export default function Summary({ bookingInfo = {}, quantity, courseInfo, usageAmount, ...props }) {
  if (_isEmpty(courseInfo)) {
    courseInfo = {
      coursePrice: 0
    };
  }
  const itemPrice = bookingInfo?.coursePrice ? bookingInfo?.coursePrice : courseInfo?.coursePrice;
  const totalAmount = usageAmount ? usageAmount : bookingInfo?.bookingPrice;
  return (
    <section className="section-box summary">
      <ul>
        <li>小計：</li>
        <li>
          {itemPrice == 0 || usageAmount
            ? helpers.formatCurrencyJPY(totalAmount || 0)
            : helpers.formatCurrencyJPY(quantity * itemPrice)}
          円
        </li>
      </ul>
      <ul>
        <li>合計：</li>
        <li>{helpers.formatCurrencyJPY(totalAmount || 0)}円</li>
      </ul>
      <ul>
        <li>[消費税・サービス料込]</li>
      </ul>
    </section>
  );
}
