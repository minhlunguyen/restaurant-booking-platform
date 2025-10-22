import "react-datepicker/dist/react-datepicker.css";
import React from "react";
import "react-calendar/dist/Calendar.css";
import constants from "utils/constants";
import BasicInfo from "components/reservationDetails/BasicInfo";
import moment from "moment-timezone";

const BookingRestaurantInfo = (props) => {
  const { seatType, restaurantInfo, numberOfVisitors, visitingTime, visitingDate, rating } = props;

  return (
    <>
      <div className="col-12 bg-white">
        <div className="employee-reservation-details custom-restaurant-info pb-0">
          <BasicInfo
            referencePage={constants.REFERENCE_PAGE.booking_step4}
            restaurantInfo={restaurantInfo}
            rating={rating}
          />
        </div>
        <div className="card mb-0">
          <div className="card-body">
            <div className="row p-3 fo-14">
              <div className="col-12 mb-3 px-0">
                <div className="line-dash" />
              </div>
              <div className="col d-flex ps-0">
                <i className="glyphicon icon-20 calendar me-2" />
                <span className="profile-item-title">{`${moment(visitingDate).format(
                  constants.MOMENT_FORMAT.MONTH_DAY_SLASH
                )}(${constants.DAY_OF_WEEK_VN[moment(visitingDate).weekday()]})`}</span>
              </div>
              <div className="col border-left px-0 d-flex justify-content-center">
                <i className="glyphicon icon-20 clock ms-3 me-2" />
                <span className="profile-item-title">{visitingTime}</span>
              </div>
              <div className="col border-left ps-0 d-flex justify-content-center">
                <i className="glyphicon icon-20 guest ms-3 me-2" />
                <span className="profile-item-title">{numberOfVisitors}名</span>
              </div>
              <div className="col-12 mt-2 d-flex ps-0">
                <i className="glyphicon icon-20 icon-seat me-2" />
                <span className="profile-item-title pe-1">{restaurantInfo?.vacantSeatInfo?.seatName}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingRestaurantInfo;
