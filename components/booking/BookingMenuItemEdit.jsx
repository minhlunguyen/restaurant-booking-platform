import "react-datepicker/dist/react-datepicker.css";
import React from "react";
import "react-calendar/dist/Calendar.css";
import Link from "next/link";
import { BOOKING_MENU } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import CommonImage from "../common/CommonImage";
import Helper from "utils/helpers";

const BookingMenuItemEdit = (props) => {
  const { restaurantInfo, courseInfo, handleDeleted, numberOfVisitors, queryTemp } = props;

  return (
    <>
      <div className="col-12 p-3 mt-3 bg-white fo-14">
        <div className="d-flex flex-row mb-3">
          <i className="glyphicon icon-20 icon-menu-booking me-2 mt-2" />
          <span className="profile-item-title mt-15">コース</span>
        </div>
        <div className="d-flex row">
          {!_isEmpty(courseInfo) && (
            <>
              <div className="col-2">
                <div className="course-img">
                  <CommonImage src={courseInfo?.courseImage[0]} layout="fill" alt="" />
                </div>
              </div>
              <div className="col-10 fo-14 ps-4 pe-3">{courseInfo?.courseName}</div>
              {/*<div className="col-1 ps-0">*/}
              {/*  <div className="div-icon-trash cursor-pointer" onClick={handleDeleted}>*/}
              {/*    <i className="glyphicon icon-16 icon-trash mt-2" />*/}
              {/*  </div>*/}
              {/*</div>*/}
              <div className="col-7 fo-14 ps-4 pe-3 offset-2 text-color-3a fo-12 mt-1">{numberOfVisitors}名 x</div>
              <div className="col-3 fo-12 mt-1">
                <span className="float-end">
                  {Helper.priceAfterDiscount(courseInfo?.coursePrice).toLocaleString("vi-VN")} VND
                </span>
              </div>
              <div className="col-12 text-center cursor-pointer mt-3">
                <div className="row">
                  <div className="col-12 mb-3">
                    <div className="line-dash"></div>
                  </div>
                </div>
                <Link
                  href={
                    BOOKING_MENU +
                    "/?" +
                    new URLSearchParams({
                      ...queryTemp,
                      courseMenu: restaurantInfo?.vacantSeatInfo?.designatedCourse,
                      booking: true
                    }).toString()
                  }
                  passHref
                >
                  <b>+ コースを追加</b>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      {courseInfo && (
        <div className="col-12 p-3 mt-3 bg-white fo-14">
          <div className="fo-12">
            <span className="profile-item-title mt-15">小計：</span>
            <span className="float-end">
              {Helper.priceAfterDiscount(courseInfo?.coursePrice * numberOfVisitors).toLocaleString("vi-VN")} VND
            </span>
          </div>
          <div className="row">
            <div className="col-12 my-3">
              <div className="line-dash"></div>
            </div>
          </div>
          <div className="fo-14">
            <span className="profile-item-title mt-15">合計：</span>
            <span className="float-end">
              <b>{Helper.priceAfterDiscount(courseInfo?.coursePrice * numberOfVisitors).toLocaleString("vi-VN")} VND</b>
            </span>
          </div>
          <div>
            <span className="fo-12 text-color-777">[消費税・サービス料込]</span>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingMenuItemEdit;
