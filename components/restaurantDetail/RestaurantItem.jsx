import React, { useEffect, useState } from "react";
import Rating from "../common/Rating";
import helpers from "utils/helpers";
import {
  postCreateFavouriteRequest,
  deleteFavouriteRequest,
  deleteFavouriteReset
} from "redux/actions/favouriteAction";
import { useDispatch, useSelector } from "react-redux";
import SliderCustom from "components/common/SliderCustom";
import LiteCalendarRestaurant from "components/restaurantDetail/LiteCalendarRestaurant";
import Link from "next/link";
import _isEmpty from "lodash/isEmpty";
import _isNil from "lodash/isNil";
import { RESTAURANT_DETAIL_LINK } from "config/AllLink";
import constants from "utils/constants";

export default function RestaurantItem(props) {
  let { restaurantInfo } = props;
  const dispatch = useDispatch();
  const { createFavourite, deleteFavourite } = useSelector((state) => state.favourite);
  const [isActiveFavourite, setIsActiveFavourite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  /**
   * Repare budget
   */
  const { dayBudget, nightBudget } = helpers.parseBudget(restaurantInfo);
  // End

  let rating = {
    voted: true,
    disableText: true,
    showCount: true,
    totalCount: helpers.numberPriceFormat(restaurantInfo?.evaluationPoint || 0, 1)
  };
  const handleFavourite = (value) => {
    setIsLoading(true);
    if (!value) {
      dispatch(deleteFavouriteRequest({ id: restaurantInfo?.favourite?._id }));
    } else {
      dispatch(postCreateFavouriteRequest({ restaurantId: restaurantInfo?._id }));
    }
  };
  const handleLoading = (status) => {
    setTimeout(() => {
      setIsLoading(status);
    }, 500);
  };
  useEffect(() => {
    if (!_isEmpty(createFavourite.data)) {
      handleLoading(false);
      if (createFavourite.data.restaurantId === restaurantInfo._id) {
        setIsActiveFavourite(true);
        restaurantInfo.favourite = createFavourite.data;
      }
    }
  }, [createFavourite, dispatch, restaurantInfo]);

  useEffect(() => {
    if (!_isEmpty(deleteFavourite.data)) {
      handleLoading(false);
      if (deleteFavourite.data.restaurantId === restaurantInfo._id) {
        dispatch(deleteFavouriteReset());
        setIsActiveFavourite(false);
        delete restaurantInfo.favourite;
      }
    }
  }, [deleteFavourite, dispatch, restaurantInfo]);

  useEffect(() => {
    if (!_isNil(restaurantInfo.favourite)) {
      setIsActiveFavourite(true);
    }
  }, []);  // eslint-disable-line
  const handleSendGAVewRestaurant = () => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_restaurant,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.restaurant_list,
        restaurant_id: restaurantInfo?._id,
        restaurant_username: restaurantInfo?.name
      }
    });
  };
  return (
    <>
      <SliderCustom img={restaurantInfo?.photos} video={restaurantInfo?.videos} heightVideo={245} />
      <div className="row bg-white info-restaurant">
        <div className="col-10 px-0 mt-1">
          <div className="row px-0">
            <div className="col-12 px-0 d-flex align-items-center">
              <span className="title" onClick={() => handleSendGAVewRestaurant()}>
                <Link href={`${RESTAURANT_DETAIL_LINK}?id=${restaurantInfo?._id}`} passHref>
                  <b className="cursor-pointer">{restaurantInfo?.name}</b>
                </Link>
              </span>
            </div>
            <div className="col-12 fo-12 px-0 my-1 text-break">
              {restaurantInfo?.area} /<i className="glyphicon icon-16 icon-train-16 cursor-pointer mx-1 icon-middle" />
              {restaurantInfo?.nearestStation} / {restaurantInfo?.genre}
            </div>
            <div className="col-12 px-0 d-flex align-items-center rating-box">
              <Rating
                voted={rating.voted}
                disableText={rating.disableText}
                showCount={rating.showCount}
                totalCount={rating.totalCount}
              />
            </div>
          </div>
        </div>
        <div className="col-2 mt-2">
          <div className="favorite-restaurant">
            {isLoading ? (
              <div className="d-flex mt-2 ms-2">
                <div className="spinner-border spinner-border-sm mt-1 ms-1" role="status"></div>
              </div>
            ) : (
              <i
                className={`glyphicon icon-24 ${
                  isActiveFavourite ? "icon-heart-outline" : "icon-heart"
                } cursor-pointer mx-1`}
                onClick={() => handleFavourite(!restaurantInfo?.favourite)}
              />
            )}
          </div>
        </div>
        <div className="col-12 mt-1 fo-12 px-0 d-flex align-items-center price-info">
          {!_isEmpty(nightBudget) && (
            <>
              <i className="glyphicon icon-16 icon-moon cursor-pointer mx-1" />
              {nightBudget}
            </>
          )}
          {!_isEmpty(dayBudget) && (
            <>
              <i className="glyphicon icon-16 icon-sun cursor-pointer ms-3 me-1" />
              {dayBudget}
            </>
          )}
        </div>
        {!_isEmpty(restaurantInfo?.pickupComment) && (
          <div className="col-12 bg-gray mt-2 px-0">
            <div className="row px-0 my-2 pickup-content text-break">
              <div className="col-10 pickup-title">pick up</div>
              <div className="col-2 d-flex flex-row-reverse">
                <i className="glyphicon icon-16 icon-like cursor-pointer" />
              </div>
              <div className="col-12 mt-1" />
              <div className="col-12 pickup-content">
                <span>{restaurantInfo.pickupComment}</span>
              </div>
            </div>
          </div>
        )}
        {!_isEmpty(helpers.removeCheckPointNegative(restaurantInfo?.checkPoint)) && (
          <div className="col-12 px-0">
            <div className="row px-0 mt-2">
              {helpers.removeCheckPointNegative(restaurantInfo?.checkPoint).map((val, key) => (
                <div key={key} className="checkpoint-content d-flex justify-content-center mb-1">
                  <span className="checkpoint-text">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="col-12 px-0 mt-1 mb-3">
          <LiteCalendarRestaurant dataCalender={restaurantInfo?.recommendDate} restaurantId={restaurantInfo?._id} />
        </div>
      </div>
    </>
  );
}
