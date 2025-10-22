import React from "react";
import CommonImage from "../common/CommonImage";
import helpers from "../../utils/helpers";

export default function DescriptionRestaurant(props) {
  const { restaurantInfo } = props;

  /**
   * Repare budget
   */
  const { dayBudget, nightBudget } = helpers.parseBudget(restaurantInfo);
  // End

  return (
    <div id="description" className="row pt-4 description-restaurant text-break">
      <div className="col-12 px-0 d-flex align-items-center">
        <i className="glyphicon icon-24 icon-place cursor-pointer" />
        <span className="ms-2 title">
          <b>レストラン情報</b>
        </span>
      </div>
      <div className="col-5 px-0 d-flex align-items-center mt-4">
        <i className="glyphicon icon-20 icon-global cursor-pointer" />
        <span className="ms-2 text-description">Webサイト</span>
      </div>
      <div className="col-7 px-0 d-flex align-items-center mt-3">
        <span className="text-description mt-1">{restaurantInfo.url}</span>
      </div>
      <div className="col-12 mt-3 line-dash"></div>
      <div className="col-5 px-0 d-flex align-items-center mt-3">
        <i className="glyphicon icon-20 icon-genre cursor-pointer" />
        <span className="ms-2 text-description">
          <b>ジャンル</b>
        </span>
      </div>
      <div className="col-7 px-0 d-flex align-items-center mt-3">
        <span className="text-description mt-1">{restaurantInfo.genre}</span>
      </div>
      <div className="col-12 mt-3 line-dash"></div>

      <div className="col-5 px-0 d-flex align-items-center mt-3">
        <i className="glyphicon icon-20 icon-yen cursor-pointer" />
        <span className="ms-2 text-description">
          <b>予算</b>
        </span>
      </div>
      <div className="col-7 px-0 d-flex align-items-center mt-3">
        <span className="text-description mt-1">
          {dayBudget ? "ランチ " + dayBudget : ""}
          {dayBudget && nightBudget ? " ／ " : ""}
          <br />
          {nightBudget ? "ディナー " + nightBudget : ""}
        </span>
      </div>
      <div className="col-12 mt-3 line-dash"></div>

      <div className="col-5 px-0 d-flex align-items-center mt-3">
        <i className="glyphicon icon-20 icon-credit-card cursor-pointer" />
        <span className="ms-2 text-description">
          <b>支払い方法</b>
        </span>
      </div>
      <div className="col-7 px-0 d-flex align-items-center mt-3">
        <span className="text-description mt-1">{restaurantInfo.paymentMethod}</span>
      </div>
      <div className="col-12 mt-3 line-dash"></div>

      <div className="col-12 px-0 d-flex align-items-center mt-3 text-description">{restaurantInfo?.profile}</div>
      <div className="col-12 bg-gray mt-3 px-0">
        <div className="row px-0 my-2 text-description">
          <div className="col-10">pick up</div>
          <div className="col-2 d-flex flex-row-reverse">
            <i className="glyphicon icon-20 icon-like cursor-pointer" />
          </div>
          <div className="col-12 mt-1"></div>
          <div className="col-2 mt-1">
            <i className="glyphicon icon-quote cursor-pointer" />
          </div>
          <div className="col-10 ps-1">{restaurantInfo?.pickupComment}</div>
        </div>
      </div>
      <div className="col-12 mt-3 px-0 d-flex flex-row justify-content-between">
        {restaurantInfo?.photos &&
          restaurantInfo.photos.map((item, i) => {
            if (i > 2) return;
            return (
              <div className="restaurant-img" key={i}>
                <CommonImage src={item} layout="fill" objectFit="cover" />
              </div>
            );
          })}
      </div>
    </div>
  );
}
