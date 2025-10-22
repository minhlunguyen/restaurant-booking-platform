import "react-datepicker/dist/react-datepicker.css";
import React from "react";
import "react-calendar/dist/Calendar.css";
import constants from "utils/constants";

const BookingPaymentInfo = (props) => {
  const { paymentMethod, purpose } = props;
  return (
    <>
      <div className="col-12 p-3 mt-3 bg-white fo-14">
        <div className="d-flex flex-row">
          <i className="glyphicon icon-20 purpose me-2 mt-2" />
          <span className="profile-item-title mt-15">利用目的</span>
        </div>
        <div className="d-flex row pt-2 text-break">
          <div className="col-5 offset-1">{constants.PURPOSE_TEXT[purpose]}</div>
        </div>
        <div className="row">
          <div className="col-12 my-3">
            <div className="line-dash"></div>
          </div>
        </div>
        <div className="d-flex flex-row">
          <i className="glyphicon icon-20 icon-credit-card me-2" />
          <span className="profile-item-title">支払い方法</span>
        </div>
        <div className="d-flex row pt-2">
          <div className="col-5 offset-1">{constants.PAYMENT_METHOD[paymentMethod]}</div>
        </div>
      </div>
    </>
  );
};

export default BookingPaymentInfo;
