import React, { useState } from "react";
import CourseMenuRestaurant from "components/restaurantDetail/CourseMenuRestaurant";
import { Modal } from "react-bootstrap";
import CommonImage from "../common/CommonImage";
import constants from "utils/constants";
import Helper from "utils/helpers";
import { BOOKING_STEP_4 } from "config/AllLink";
import Link from "next/link";
import SliderCustom from "../common/SliderCustom";
import helpers from "../../utils/helpers";

export default function CourseMenuList(props) {
  const {
    courseInfo,
    showTitle = true,
    numberOfVisitors = 0,
    query = null,
    showCart = false,
    courseMenu = "",
    booking = false
  } = props;
  const [show, setShow] = useState(false);
  const [courseInfoModal, setCourseInfoModal] = useState(null);

  const handleShow = (i) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_menu,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        menu_id: courseInfo[i]._id,
        menu_name: courseInfo[i].courseName,
        menu_price: courseInfo[i].coursePrice
      }
    });
    setCourseInfoModal(courseInfo[i]);
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
  };
  return (
    <>
      <div id="course" className="course-restaurant">
        {showTitle && (
          <div className="row mt-4">
            <div className="col-12 px-0 d-flex align-items-center">
              <span className="title">
                <b>コース</b>
              </span>
            </div>
          </div>
        )}
        {courseInfo &&
          courseInfo.map((course, i) => {
            if (booking && course?._id !== courseMenu) {
              return false;
            }
            return <CourseMenuRestaurant handleShow={() => handleShow(i)} key={i} courseInfo={course} />;
          })}
        {courseInfoModal && (
          <Modal show={show} onHide={handleClose} className={"modal fade modal-full-page"} centered size="sm">
            <Modal.Body>
              <div className="menu-detail-modal booking-page text-break">
                <div className="row mx-0 px-0 po-course pb-1">
                  <div className="bg-header d-flex justify-content-center">
                    <div className="arrow-back" onClick={handleClose}>
                      <i className="glyphicon icon-close"></i>
                    </div>
                    <div className="label-top-menu">
                      <b>{booking ? "コースの詳細" : "コースの詳細"}</b>
                    </div>
                  </div>
                  <div className="col-12 px-0">
                    <div className="item-img">
                      <SliderCustom img={courseInfoModal?.courseImage} />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 course-name mt-3">
                    <b>{courseInfoModal.courseName}</b>
                  </div>
                  <div className="col-12 d-flex my-2">
                    <span className="percent-discount">{constants.PRICE_PERCENT_DISCOUNT * 100}% OFF</span>
                  </div>
                  <div className="col-12">
                    <div className="d-flex align-self-center">
                      <b>{Helper.priceAfterDiscountVND(courseInfoModal.coursePrice)} VND</b>
                      <span className="old-price ms-2">{Helper.formatCurrencyVND(courseInfoModal.coursePrice)} VND</span>
                    </div>
                  </div>
                </div>
                <div className="row mt-3 row-space"></div>
                <div className="row mx-0 fo-14 mt-18">
                  <div className="col-1">
                    <i className="glyphicon icon-20 icon-restaurant-menu cursor-pointer" />
                  </div>
                  <div className="col-11 ps-2">
                    <span className="text-description">
                      <b>コース詳細</b>
                    </span>
                    <p className="mt-2 break-word-wrap">{courseInfoModal.courseDetail}</p>
                  </div>
                  <div className="col-12">
                    <div className="line-dash"></div>
                  </div>
                </div>
                <div className="row mx-0 fo-14 mt-18">
                  <div className="col-1">
                    <i className="glyphicon icon-20 icon-glass cursor-pointer" />
                  </div>
                  <div className="col-11 ps-2">
                    <span className="text-description">
                      <b>飲み放題</b>
                    </span>
                    <p className="mt-2">{courseInfoModal.openBar}</p>
                  </div>
                </div>
                {showCart && (
                  <Link
                    href={BOOKING_STEP_4 + "/?" + new URLSearchParams({ ...query, courseId: courseInfoModal._id })}
                    passHref
                  >
                    <div className="row mx-0 fo-16 mt-18 px-3 btn-add-cart">
                      <div className="col-12 bg-black px-3 py-2 border-radius-4px">
                        <span>
                          {numberOfVisitors}名 •{" "}
                          {(numberOfVisitors * Helper.priceAfterDiscount(courseInfoModal.coursePrice)).toLocaleString(
                            "vi-VN"
                          )}
                          円
                        </span>{" "}
                        <span className="float-end">追加する</span>
                      </div>
                    </div>
                  </Link>
                )}
              </div>
            </Modal.Body>
          </Modal>
        )}
      </div>
    </>
  );
}
