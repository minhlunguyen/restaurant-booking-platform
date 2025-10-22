import React from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _toString from "lodash/toString";
import { getUsageInfoListReset } from "redux/actions/employeeUsageInfoAction";
import CommonImage from "components/common/CommonImage";
import Rating from "components/common/Rating";
import { RESTAURANT_DETAIL_LINK } from "config/AllLink";
import helpers from "utils/helpers";
import constants from "utils/constants";

export default function BasicInfo({ restaurantInfo, rating, orderStatus = "Reserved", referencePage, ...props }) {
  const dispatch = useDispatch();
  const router = useRouter();

  if (_isEmpty(restaurantInfo)) {
    restaurantInfo = {
      photos: [],
      name: "",
      area: "",
      nearestStation: "",
      genre: ""
    };
  }
  if (_isEmpty(rating)) {
    rating = {
      voted: true,
      disableText: true,
      showCount: true,
      totalCount: "0"
    };
  }

  let img = "/no-picture.png";
  if (!_isEmpty(restaurantInfo.photos)) {
    img = restaurantInfo.photos[0];
  }

  const handleClickRetaurantDetail = (e) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_restaurant,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: referencePage || constants.REFERENCE_PAGE[orderStatus],
        restaurant_id: restaurantInfo._id,
        restaurant_username: restaurantInfo.name
      }
    });
    e.preventDefault();
    dispatch(getUsageInfoListReset());
    router.push(`${RESTAURANT_DETAIL_LINK}?id=${_toString(restaurantInfo._id)}`);
  };

  return (
    <section className="row section-box basic-info cursor-pointer" onClick={(e) => handleClickRetaurantDetail(e)}>
      <div className="left">
        <CommonImage src={img} alt={restaurantInfo.name} layout="responsive" width="3x" height="2x" />
      </div>
      <div className="right">
        <h3>{restaurantInfo.name}</h3>
        <div className="station">
          <span>{restaurantInfo.area}</span>
          <span>{restaurantInfo.nearestStation}</span>
          <span>{restaurantInfo.genre}</span>
        </div>
        <div className="rating-box">
          <Rating
            voted={rating.voted}
            disableText={rating.disableText}
            showCount={rating.showCount}
            totalCount={rating.totalCount}
          />
        </div>
      </div>
    </section>
  );
}
