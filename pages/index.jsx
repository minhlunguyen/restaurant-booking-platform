import React, { useEffect, useState } from "react";
import TopMenu from "components/common/TopMenu";
import Router, { useRouter } from "next/router";
import helpers from "utils/helpers";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import SliderCustom from "../components/common/SliderCustom";
import CommonImage from "../components/common/CommonImage";
import SearchBooking from "../components/topPage/SearchBooking";
import TopPageArea from "../components/topPage/TopPageArea";
import RestaurantRank from "../components/topPage/RestaurantRank";
import { Modal } from "react-bootstrap";
import SearchForm from "../components/search/SearchForm";
import { getRestaurantListRequest, getRestaurantListReset } from "redux/actions/restaurantAction";
import constants from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import PaginationLazyLoadWithQuery from "../components/pagination/LazyLoadWithQuery";
import Loading from "../components/common/Loading";
import RestaurantItem from "../components/restaurantDetail/RestaurantItem";
import ButtonBackToTop from "components/common/ButtonBackToTop";
import moment from "moment-timezone";

export default function Home() {
  const [userInfo, setUserInfo] = useState(null);
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [listEntity, setListEntity] = useState({});
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isFinish, setIsFinish] = useState(false);
  const dispatch = useDispatch();
  const { area } = router.query;
  useEffect(() => {
    if (!router.isReady) return;
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    }
    setUserInfo(userLogged);
    if (area) {
      setTimeout(() => window.scrollTo({ top: 600, behavior: "smooth" }), 1000);
    }
  }, [router.isReady, area]);
  const { restaurantList } = useSelector((state) => state.restaurant);

  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
  };

  useEffect(() => {
    dispatch(getRestaurantListReset());
  }, [dispatch]);

  useEffect(() => {
    const data = _get(restaurantList, "data", {});
    setIsLoading(restaurantList.loading);
    setIsFinish(restaurantList.isFinish);
    if (!_isEmpty(data)) {
      setTotal(restaurantList?.totalPage);
    }
    setListEntity(data);
  }, [restaurantList, dispatch]);
  const handlePagingLoad = (params) => {
    if (!router.isReady) return;
    dispatch(getRestaurantListRequest(params));
  };
  const config = {
    params: {
      limit: constants.PAGINATION_DEFAULT.FAVOURITE.LIMIT,
      page: constants.PAGINATION_DEFAULT.FAVOURITE.PAGE,
      dateClient: moment().format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE_DASH_TIME)
    },
    func: handlePagingLoad,
    data: restaurantList
  };
  const [refObserver] = PaginationLazyLoadWithQuery(config);

  return (
    <>
      {userInfo && (
        <div className="top-page">
          <div className="position-relative">
            <SliderCustom img={constants.SLIDER_TOP_IMG} />
            <TopMenu logo={false} />
            <div className="logo-brand">
              <CommonImage src="/images/brand-logo-full.svg" layout="fill" alt="" />
            </div>
            <div className="row box-search px-0 mx-0">
              <div className="col-12">
                <SearchBooking handleShow={handleShow} />
              </div>
            </div>
          </div>
          <div className="container bg-gray pb-5">
            <div className="top-area">
              <TopPageArea area={area} />
            </div>
            <div className="top-restaurant-rank mt-3">
              <RestaurantRank area={area} />
            </div>
            <div id="restaurant" className="restaurant-container">
              {!_isEmpty(listEntity) ? (
                <>
                  <div className="row justify-content-between mt-2">
                    <div className="col-12 search-result-total">
                      <span>{total || 0}軒のレストランが掲載されています</span> <br />
                    </div>
                  </div>
                  {listEntity.map((item, index) => (
                    <div key={index} className="row justify-content-between mt-3">
                      <div className="restaurant-detail restaurant-item">
                        <RestaurantItem restaurantInfo={item} />
                      </div>
                    </div>
                  ))}
                  <ButtonBackToTop />
                </>
              ) : (
                <p className="text-center mt-5">{!isLoading ? "データなし" : ""}</p>
              )}

              {!isFinish && (
                <div ref={refObserver} className="load-more" style={{ width: "100%" }}>
                  {isLoading && (
                    <div className="d-flex justify-content-center mt-3">
                      <Loading />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <Modal show={show} className={"modal fade modal-full-page"} centered size="sm">
            <Modal.Body>
              <div className="menu-detail-modal booking-page">
                <div className="row mx-0 px-0 po-course pb-1">
                  <div className="bg-header d-flex justify-content-center">
                    <div className="arrow-back" onClick={handleClose}>
                      <i className="glyphicon icon-close"></i>
                    </div>
                    <div className="label-top-menu">
                      <b>レストラン検索</b>
                    </div>
                  </div>
                  <div className="col-12 d-flex justify-content-center px-0">
                    <div className="modal-search-form">
                      <SearchForm />
                    </div>
                  </div>
                </div>
              </div>
            </Modal.Body>
          </Modal>
        </div>
      )}
    </>
  );
}
