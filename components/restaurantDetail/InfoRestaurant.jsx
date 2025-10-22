import React, { useEffect, useState } from "react";
import Rating from "../common/Rating";
import helpers from "../../utils/helpers";
import Image from "next/image";
import {
  postCreateFavouriteRequest,
  deleteFavouriteRequest,
  deleteFavouriteReset
} from "redux/actions/favouriteAction";
import { useDispatch, useSelector } from "react-redux";
import _isEmpty from "lodash/isEmpty";
import { getRestaurantDetailRequest } from "redux/actions/restaurantAction";

export default function InfoRestaurant(props) {
  const { restaurantInfo, id } = props;
  const dispatch = useDispatch();
  const { createFavourite, deleteFavourite } = useSelector((state) => state.favourite);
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

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
    if (!_isEmpty(deleteFavourite.data)) {
      dispatch(deleteFavouriteReset());
      dispatch(getRestaurantDetailRequest({ id: id }));
    }
    if (!_isEmpty(createFavourite.data)) {
      dispatch(getRestaurantDetailRequest({ id: id }));
    }
  }, [createFavourite, deleteFavourite, dispatch, id]);
  return (
    <>
      <div className="row mt-3 mb-4 info-restaurant">
        <div className="col-10 px-0">
          <div className="row px-0">
            <div className="col-12 px-0 d-flex align-items-center">
              <span className="title">
                <b>{restaurantInfo?.name}</b>
              </span>
            </div>
            <div className="col-12 fo-12 px-0 my-1 text-break">
              {restaurantInfo?.area} /<i className="glyphicon icon-16 icon-train-16 icon-middle cursor-pointer mx-1" />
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
            <div className="col-12 fo-12 px-0 d-flex align-items-center price-info">
              {nightBudget && (
                <>
                  <i className="glyphicon icon-16 icon-moon cursor-pointer mx-1" />
                  {nightBudget}
                </>
              )}
              {dayBudget && (
                <>
                  <i className="glyphicon icon-16 icon-sun cursor-pointer ms-3 me-1" /> {dayBudget}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="col-2">
          <div className="favorite-restaurant">
            {isLoading ? (
              <div className="d-flex mt-2 ms-2">
                <div className="spinner-border spinner-border-sm mt-1 ms-1" role="status"></div>
              </div>
            ) : (
              <i
                className={`glyphicon icon-24 ${
                  restaurantInfo?.favourite ? "icon-heart-outline" : "icon-heart"
                } cursor-pointer mx-1`}
                onClick={() => handleFavourite(!restaurantInfo?.favourite)}
              />
            )}
            <div className="map-img mt-4">
              <Image src={"/img/google-map.png"} alt="" layout="fill" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
