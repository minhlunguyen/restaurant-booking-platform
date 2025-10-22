import React from "react";
import _isEmpty from "lodash/isEmpty";
import Link from "next/link";
import CommonImage from "components/common/CommonImage";
import Payment from "components/usageInfo/Payment";
import helpers from "utils/helpers";
import constants from "utils/constants";

export default function ReservationItem(props) {
  let { _id, orderStatus, visitingDate, restaurantInfo, usageAmount, bookingInfo } = props;

  const statusReserved = constants.RESERVATION_STATUS_KEYWORD.Reserved;

  let nowDay = "";
  if (orderStatus === statusReserved && helpers.checkDiffDaysWithCurrent(visitingDate) === 0) {
    nowDay = <span>来たる</span>;
  }

  let img = "/no-picture.png";
  if (!_isEmpty(restaurantInfo?.photos)) {
    img = restaurantInfo.photos[0];
  }

  const html = (
    <>
      <Link href={helpers.getLinkOrderDetail(_id)} passHref>
        <section className="item">
          <div className="row">
            <div className="img">
              <CommonImage src={img} alt={restaurantInfo?.name} layout="responsive" width="3x" height="2x" />
            </div>
            <div className="info">
              <h3 className="icon">{restaurantInfo?.name}</h3>
              <div className="row">
                <ul className="price">
                  <li>{helpers.formatVistingDate(props)}</li>
                  <li>{helpers.formatCurrencyVND(usageAmount ? usageAmount : bookingInfo?.bookingPrice || 0)} VND</li>
                </ul>
              </div>
            </div>
          </div>
          <Payment entity={props} />
        </section>
      </Link>
    </>
  );

  return html;
}
