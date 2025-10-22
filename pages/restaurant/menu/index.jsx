import React, { useEffect, useState } from "react";
import { getRestaurantMenuRequest } from "redux/actions/restaurantAction";
import { useDispatch, useSelector } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Loading from "components/common/Loading";
import TabLine from "components/common/TabLine";
import CourseMenuList from "components/menu/CourseMenuList";
import CommonMenuList from "components/menu/CommonMenuList";
import DrinkMenuList from "components/menu/DrinkMenuList";
import BackgroundTop from "components/common/BackgroundTop";
import ButtonBackToTop from "components/common/ButtonBackToTop";
import { RESTAURANT_DETAIL_LINK } from "config/AllLink";

const MenuListPage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;
  const [entity, setEntity] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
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

  return (
    <>
      <div className="container restaurant-menu text-break">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <>
            <BackgroundTop link={RESTAURANT_DETAIL_LINK + "?id=" + id} label="メニュー" />
            <TabLine
              data={[
                {
                  class: "active",
                  href: "#course",
                  content: "コース"
                },
                {
                  class: "",
                  href: "#common",
                  content: "料理"
                },
                {
                  class: "",
                  href: "#drink",
                  content: "ドリンク"
                }
              ]}
            />
            <div className="row mt-3 row-space"></div>
            <CourseMenuList courseInfo={entity?.courseList} />
            <div className="row mt-3 row-space"></div>
            <CommonMenuList commonList={entity?.commonList} />
            <div className="row mt-3 row-space"></div>
            <DrinkMenuList drinkList={entity?.drinkList} />
            <ButtonBackToTop />
          </>
        )}
      </div>
    </>
  );
};

export default MenuListPage;
