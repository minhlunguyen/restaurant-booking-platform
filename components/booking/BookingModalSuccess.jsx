import "react-datepicker/dist/react-datepicker.css";
import constants from "utils/constants";
import React from "react";
import { Modal } from "react-bootstrap";
import "react-calendar/dist/Calendar.css";
import moment from "moment-timezone";
import Helper from "utils/helpers";
import Image from "next/image";

const BookingModalSuccess = (props) => {
  const { show, handleClose, restaurantInfo, reservationInfo, redirectHomePage, courseInfo } = props;

  return (
    <>
      <Modal
        show={show}
        backdrop="static"
        keyboard={false}
        onHide={handleClose}
        className={"modal fade modal-booking-page"}
        centered
      >
        <Modal.Body>
          <div className="menu-detail-modal booking-page">
            <div className="bg-img-reservation-success">
              <Image src={"/images/bg-reservation-success.png"} alt="" layout="fill" />
              <div className="bg-header d-flex justify-content-center text-white">
                <div className="arrow-back" onClick={handleClose}>
                  <i className="glyphicon close-white"></i>
                </div>
                <div className="col-12 text-center title-modal">
                  <b>予約ありがとうございます</b>
                </div>
              </div>
            </div>

            <div className="row mt-3 fo-12 text-color-3a content-booking text-break">
              <div className="col-4">レストラン：</div>
              <div className="col-8">{restaurantInfo.name}</div>
              <div className="col-12">
                <div className="line-dash"></div>
              </div>
              <div className="col-4">日時：</div>
              <div className="col-8">
                {moment(reservationInfo.visitingDate).format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_VN)} (
                {constants.DAY_OF_WEEK_VN[moment(reservationInfo.visitingDate).weekday()]}){" "}
                {reservationInfo.visitingTime}
              </div>
              <div className="col-12">
                <div className="line-dash"></div>
              </div>
              <div className="col-4">人数：</div>
              <div className="col-8">{reservationInfo.numberOfVisitors}名</div>
              <div className="col-12">
                <div className="line-dash"></div>
              </div>
              <div className="col-4">席を選択：</div>
              <div className="col-8">
                <span className="profile-item-title pe-1 d-flex align-items-center">
                  {reservationInfo?.vacantSeatInfo?.seatName}
                </span>
              </div>
              <div className="col-12">
                <div className="line-dash"></div>
              </div>
              <div className="col-4">利用目的：</div>
              <div className="col-8">
                <p>{constants.PURPOSE_TEXT[reservationInfo.purpose]}</p>
                <p>{restaurantInfo?.employeeInfo?.employeeName}</p>
                <p>{restaurantInfo?.employeeInfo?.employeeEmail}</p>
                <p>{restaurantInfo?.employeeInfo?.employeePhone}</p>
              </div>
              <div className="col-12">
                <div className="line-dash"></div>
              </div>
              <div className="col-4 mb-2">支払い方法：</div>
              <div className="col-8">{constants.PAYMENT_METHOD[reservationInfo.paymentMethod]}</div>
              {courseInfo && (
                <>
                  <div className="col-12">
                    <div className="line-dash mt-0"></div>
                  </div>
                  <div className="col-4 mb-2">メニュー：</div>
                  <div className="col-12 fo-12">
                    <div className="row bg-gray py-2 d-flex align-items-center">
                      <div className="col-7 ps-2 pe-1">{courseInfo?.courseName}</div>
                      <div className="col-2 pe-0"> {reservationInfo.numberOfVisitors}名 x</div>
                      <div className="col-3 pe-1">
                        <span className="float-end">
                          {" "}
                          {Helper.priceAfterDiscount(courseInfo?.coursePrice).toLocaleString("vi-VN")} VND
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 mt-3 fo-14">
                    <span className="float-end font-w-500">
                      合計：{" "}
                      {Helper.priceAfterDiscount(
                        courseInfo?.coursePrice * reservationInfo.numberOfVisitors
                      ).toLocaleString("vi-VN")} VND
                      円
                    </span>
                  </div>
                  <div className="col-12 fo-12 text-color-777">
                    <span className="float-end">[消費税・サービス料込]</span>
                  </div>
                </>
              )}
              <div className="col-12 mb-3 mt-4">
                <button className="btn btn-submit mt-2" onClick={() => redirectHomePage()}>
                  <span>Topへ</span>
                </button>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default BookingModalSuccess;
