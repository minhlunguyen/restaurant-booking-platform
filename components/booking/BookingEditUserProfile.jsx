import "react-datepicker/dist/react-datepicker.css";
import React from "react";
import "react-calendar/dist/Calendar.css";
import Link from "next/link";
import { MYPAGE_PROFILE_LINK } from "config/AllLink";

const BookingEditUserProfile = (props) => {
  const { callBack, restaurantInfo } = props;

  return (
    <>
      <div className="col-9 p-3 fo-16 mb-0 pb-0">
        <b>あなたの情報</b>
      </div>
      <div className="col-3 p-3 fo-16 mb-0 pb-0">
        <Link href={MYPAGE_PROFILE_LINK + "/?callBack=" + encodeURIComponent(callBack)} passHref replace>
          <div className="div-icon-pen cursor-pointer float-end">
            <i className="glyphicon icon-16 icon-pen mt-2" />
          </div>
        </Link>
      </div>
      <div className="col-12 p-3 fo-14 text-break">
        <div className="d-flex row bg-white border-8px mx-0 pb-3">
          <div className="col-5 pe-0 d-flex align-items-center">
            <i className="glyphicon icon-20 guest me-2 mt-2" />
            <span className="profile-item-title mt-15">名前</span>
          </div>
          <div className="col-7 ps-0 mt-15">{restaurantInfo?.employeeInfo?.employeeName}</div>
          <div className="col-5 pe-0 d-flex align-items-center">
            <i className="glyphicon icon-20 icon-mail me-2 mt-1" />
            <span className="profile-item-title mt-1">Eメール</span>
          </div>
          <div className="col-7 ps-0 mt-15">{restaurantInfo?.employeeInfo?.employeeEmail}</div>

          <div className="col-5 pe-0 d-flex align-items-center">
            <i className="glyphicon icon-20 icon-phone me-2 mt-1" />
            <span className="profile-item-title mt-15">電話番号</span>
          </div>
          <div className="col-7 ps-0 mt-15">{restaurantInfo?.employeeInfo?.employeePhone}</div>
        </div>
      </div>
    </>
  );
};

export default BookingEditUserProfile;
