import React, { useEffect, useState } from "react";
import { getRestaurantMenuRequest } from "redux/actions/restaurantAction";
import { useDispatch, useSelector } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Loading from "components/common/Loading";
import CourseMenuList from "components/menu/CourseMenuList";
import BackgroundTop from "components/common/BackgroundTop";
import ButtonBackToTop from "components/common/ButtonBackToTop";
import { BOOKING_STEP_4, SIGN_IN_LINK } from "config/AllLink";

const BookingMenuListPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.restaurantId;
  const [entity, setEntity] = useState({});
  const [query, setQuery] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { numberOfVisitors, courseMenu, booking = false } = router.query;

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push(SIGN_IN_LINK);
    } else {
      setIsLoading(true);
      dispatch(getRestaurantMenuRequest({ id: id }));
    }
  }, [router.isReady, dispatch, id]);

  let { restaurantMenu } = useSelector((state) => state.restaurant);

  useEffect(() => {
    const entity = _get(restaurantMenu, "data", {});
    if (!_isEmpty(entity)) {
      setEntity(entity);
      setIsLoading(false);
    }
  }, [restaurantMenu]);

  useEffect(() => {
    const queryTemp = { ...router.query };
    setQuery(queryTemp);
  }, [router.isReady, router.query]);

  return (
    <>
      <div className="container restaurant-menu">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <>
            <BackgroundTop link={BOOKING_STEP_4 + "/?" + new URLSearchParams(query).toString()} label="コース" />
            <CourseMenuList
              query={query}
              courseInfo={entity?.courseList}
              showTitle={false}
              numberOfVisitors={numberOfVisitors}
              showCart={true}
              courseMenu={courseMenu}
              booking={booking}
            />
            <ButtonBackToTop />
          </>
        )}
      </div>
    </>
  );
};

export default BookingMenuListPage;
