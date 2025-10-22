import "react-datepicker/dist/react-datepicker.css";
import React, { Fragment } from "react";
import "react-calendar/dist/Calendar.css";

const BookingStepActive = (props) => {
  const { maxStep = 4, stepActive = 1 } = props;
  const content = [];
  for (let i = 1; i <= maxStep; i++) {
    content.push(
      <Fragment key={i}>
        <div className={`step-booking${i == stepActive ? "-active" : ""}`}>{i}</div>
        {i < maxStep ? <div className="step-dash"></div> : ""}
      </Fragment>
    );
  }
  return (
    <>
      <div className="row">
        <div className="col-12 d-flex flex-row justify-content-center mt-3">{content}</div>
      </div>
    </>
  );
};

export default BookingStepActive;
