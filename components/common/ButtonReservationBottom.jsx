import React, { useState } from "react";
import Link from "next/link";
import { BOOKING_STEP_1 } from "config/AllLink";
import ButtonSubmit from "./ButtonSubmit";
import helpers from "utils/helpers";
import constants from "utils/constants";

export default function ButtonReservationBottom(props) {
  const { restaurantInfo } = props;
  const [isLoading, setIsLoading] = useState(false);
  const handleBooking = () => {
    setIsLoading(true);
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.start_booking,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.restaurant_profile,
        restaurant_id: restaurantInfo._id
      }
    });
  };
  return (
    <>
      <div className="row mt-4 cursor-pointer" onClick={() => handleBooking()}>
        <div className="col-12 px-0 div-btn-fixed">
          <Link href={BOOKING_STEP_1 + "/?restaurantId=" + restaurantInfo?._id} passHref>
            <ButtonSubmit
              isLoading={isLoading}
              className="w-10 btn-submit btn-fixed btn-submit-multiple-select btn mt-2"
              btnName="予約する"
            />
          </Link>
        </div>
      </div>
    </>
  );
}
