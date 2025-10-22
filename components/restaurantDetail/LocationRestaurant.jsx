import React, { useState } from "react";
import GoogleMap from "../common/GoogleMap";
import { BOOKING_STEP_1 } from "config/AllLink";
import Link from "next/link";
import ButtonSubmit from "../common/ButtonSubmit";

export default function LocationRestaurant(props) {
  const { restaurantInfo } = props;

  return (
    <>
      <div id="location" className="row pt-4 location-restaurant text-break">
        <div className="col-12 px-0 d-flex align-items-center">
          <i className="glyphicon icon-24 icon-map cursor-pointer" />
          <span className="ms-2 title">
            <b>アクセス</b>
          </span>
        </div>
        <div className="col-12 px-0 my-3">
          <GoogleMap latitude={restaurantInfo?.googleMap?.lat} longitude={restaurantInfo?.googleMap?.lng} />
        </div>
        <div className="col-5 px-0 d-flex align-items-center mt-3">
          <i className="glyphicon icon-20 icon-location cursor-pointer" />
          <span className="ms-2 text-description">
            <b>住所</b>
          </span>
        </div>
        <div className="col-7 px-0 d-flex align-items-center mt-3">
          {restaurantInfo?.address}, {restaurantInfo?.area}
        </div>
        <div className="col-12 mt-3 line-dash"></div>
        <div className="col-5 px-0 d-flex align-items-center mt-3">
          <i className="glyphicon icon-20 icon-train cursor-pointer" />
          <span className="ms-2 text-description">
            <b>最寄り駅</b>
          </span>
        </div>
        <div className="col-7 px-0 d-flex align-items-center mt-3">{restaurantInfo?.nearestStation}</div>
        <div className="col-12 mt-3 line-dash"></div>
        <div className="col-5 px-0 d-flex align-items-center mt-3">
          <i className="glyphicon icon-20 icon-lock cursor-pointer" />
          <span className="ms-2 text-description">
            <b>営業時間</b>
          </span>
        </div>
        <div className="col-7 px-0 d-flex align-items-center mt-3 pre-wrap">{restaurantInfo?.openingHours}</div>
        <div className="col-12 mt-3 line-dash"></div>
        <div className="col-5 px-0 d-flex align-items-center mt-3">
          <i className="glyphicon icon-20 icon-calendar cursor-pointer" />
          <span className="ms-2 text-description">
            <b>休業日</b>
          </span>
        </div>
        <div className="col-7 px-0 d-flex align-items-center mt-3 pre-wrap">
          {restaurantInfo?.offDayText ? restaurantInfo.offDayText : "なし"}
        </div>
        <div className="col-12 mt-3 line-dash"></div>
        <div className="col-5 px-0 d-flex align-items-center mt-3">
          <i className="glyphicon icon-20 icon-phone cursor-pointer" />
          <span className="ms-2 text-description">
            <b>電話番号</b>
          </span>
        </div>
        <div className="col-7 px-0 d-flex align-items-center mt-3">{restaurantInfo?.phone}</div>
      </div>
    </>
  );
}
