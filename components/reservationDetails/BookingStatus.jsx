import React from "react";
import helpers from "utils/helpers";

export default function BookingStatus({ id, orderStatus, ...props }) {
  return (
    <div className="booking-status">
      <ul className="d-flex align-items-center flex-row">
        <li>予約番号 : #{id || "###"}</li>
        <li>
          <span>{helpers.displayOrderStatus(orderStatus || "Reserved")}</span>
        </li>
      </ul>
    </div>
  );
}
