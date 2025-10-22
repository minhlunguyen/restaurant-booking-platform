import React from "react";
import _isEmpty from "lodash/isEmpty";
import constants from "utils/constants";

export default function Payment({ entity, ...props }) {
  if (_isEmpty(entity)) {
    entity = {
      paymentMethod: "",
      purpose: ""
    };
  }

  const purpose = constants.PURPOSE_TEXT[entity.purpose];
  const paymentMethod = constants.PAYMENT_METHOD[entity.paymentMethod];
  return (
    <div className="row top-line">
      <ul>
        <li>{paymentMethod}</li>
        <li>{purpose}</li>
      </ul>
    </div>
  );
}
