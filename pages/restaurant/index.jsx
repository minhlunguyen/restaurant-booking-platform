import React, { useEffect, useState } from "react";
import { getRestaurantDetailRequest, getRestaurantDetailReset } from "redux/actions/restaurantAction";
import { useDispatch, useSelector } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Loading from "components/common/Loading";
import TopMenu from "components/common/TopMenu";
import CalenderRestaurant from "components/restaurantDetail/CalendarRestaurant";
import DescriptionRestaurant from "components/restaurantDetail/DescriptionRestaurant";
import CourseRestaurant from "components/restaurantDetail/CourseRestaurant";
import LocationRestaurant from "components/restaurantDetail/LocationRestaurant";
import ButtonListRestaurant from "components/restaurantDetail/ButtonListRestaurant";
import InfoRestaurant from "components/restaurantDetail/InfoRestaurant";
import SliderCustom from "components/common/SliderCustom";
import Breadcrumb from "components/common/Breadcrumb";
import Helper from "utils/helpers";
import { HOME_PAGE } from "config/AllLink";
import ButtonBackToTop from "components/common/ButtonBackToTop";
import ButtonReservationBottom from "components/common/ButtonReservationBottom";

const RestaurantDetail = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;
  const [entity, setEntity] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [dataCalendar, setDataCalendar] = useState({});
  const [tabSelected, setTabSelected] = useState("top");

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    } else {
      setIsLoading(true);
      dispatch(getRestaurantDetailRequest({ id: id }));
    }
  }, [router.isReady, dispatch, id]);

  let { restaurantDetail } = useSelector((state) => state.restaurant);

  useEffect(() => {
    const entity = _get(restaurantDetail, "data", {});
    if (!_isEmpty(entity.error)) {
      dispatch(getRestaurantDetailReset());
      Router.push(HOME_PAGE);
    } else if (!_isEmpty(entity)) {
      setEntity(entity);
      setIsLoading(false);
      setDataCalendar(Helper.parseAvailableRecommendDate(entity?.recommendDate));
    }
  }, [restaurantDetail, dispatch]);
  return (
    <>
      <TopMenu />
      <div className="container restaurant-detail">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <>
            {entity && (
              <Breadcrumb
                breadcrumbList={{
                  トップ: HOME_PAGE,
                  レストラン: HOME_PAGE,
                  [entity.area]: HOME_PAGE + "?area=" + entity.area
                }}
                breadcrumbActive={entity?.name}
              />
            )}
            <SliderCustom img={entity?.photos} video={entity?.videos} />
            <InfoRestaurant restaurantInfo={entity} id={id} />
            <ButtonListRestaurant setTabSelected={setTabSelected} />

            {["top"].includes(tabSelected) && (
              <CalenderRestaurant dataCalender={dataCalendar} restaurantInfo={entity} />
            )}

            {["top", "description"].includes(tabSelected) && (
              <>
                <DescriptionRestaurant restaurantInfo={entity} />
                <div className="row mt-3 row-space"></div>
              </>
            )}
            {["top", "course"].includes(tabSelected) && (
              <>
                <CourseRestaurant courseInfo={entity?.courseInfo} restaurantId={entity?._id} />
                <div className="row mt-3 row-space"></div>
              </>
            )}

            {["top", "location"].includes(tabSelected) && <LocationRestaurant restaurantInfo={entity} />}
            <ButtonReservationBottom restaurantInfo={entity} />
            <ButtonBackToTop />
          </>
        )}
      </div>
    </>
  );
};

export default RestaurantDetail;
