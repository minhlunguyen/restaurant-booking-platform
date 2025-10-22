import React from "react";
import Helper from "utils/helpers";
import constants from "utils/constants";

export default function ItemMenuRestaurant(props) {
  const { name, detail, price } = props;
  return (
    <div className="row mt-4 item-menu pb-3">
      <div className="col-12 px-0">
        <div>
          <b className="fo-14 text-black break-word-wrap">{name.trim()}</b>
        </div>
        <div className="my-1 text-color-3a break-word-wrap">{detail}</div>
        <div className="d-flex align-self-center">
          <span className="old-price">{Helper.formatCurrencyVND(price)}</span>
          <i className="glyphicon icon-16 arrow-right-16 cursor-pointer mx-2" />
          <b>{Helper.priceAfterDiscountVND(price)} VND</b>
          <span className="percent-discount ms-3">{constants.PRICE_PERCENT_DISCOUNT * 100}% OFF</span>
        </div>
      </div>
    </div>
  );
}
