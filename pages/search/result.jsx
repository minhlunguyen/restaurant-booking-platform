import React, { useEffect, useState } from "react";
import { HOME_PAGE, SEARCH_LINK } from "config/AllLink";
import Router, { useRouter } from "next/router";
import TopMenu from "components/common/TopMenu";
import ButtonSubmit from "components/common/ButtonSubmit";
import Breadcrumb from "components/common/Breadcrumb";
import moment from "moment-timezone";
import constants from "utils/constants";
import i18n from "i18n";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _isArray from "lodash/isArray";
import _join from "lodash/join";
import helpers from "utils/helpers";
import { getSearchRestaurantRequest } from "redux/actions/searchAction";
import { useDispatch, useSelector } from "react-redux";
import RestaurantItem from "components/restaurantDetail/RestaurantItem";
import Loading from "components/common/Loading";
import PaginationLazyLoadWithQuery from "components/pagination/LazyLoadWithQuery";
import { Modal } from "react-bootstrap";
import SearchForm from "../../components/search/SearchForm";

const SearchResultPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { purpose, area, date, time, numberOfPeople } = router.query;
  const [listEntity, setListEntity] = useState({});
  const [totalPage, setTotalPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isFinish, setIsFinish] = useState(false);
  const [show, setShow] = useState(false);
  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
  };
  const searchCondition = constants.RESTAURANT_SEARCH_CONDITIONS;
  const handleSearch = () => {
    router.push({
      pathname: SEARCH_LINK,
      query: router.query
    });
  };

  const { searchRestaurant } = useSelector((state) => state.search);
  useEffect(() => {
    if (!router.isReady) return;
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    }
  }, [router.isReady, dispatch]);

  const handlePagingLoad = (params) => {
    if (!router.isReady) return;
    dispatch(getSearchRestaurantRequest(params));
  };

  const config = {
    params: {
      limit: constants.PAGINATION_DEFAULT.FAVOURITE.LIMIT,
      page: constants.PAGINATION_DEFAULT.FAVOURITE.PAGE
    },
    func: handlePagingLoad,
    data: searchRestaurant
  };

  const [refObserver] = PaginationLazyLoadWithQuery(config);

  useEffect(() => {
    const data = _get(searchRestaurant, "data", {});
    setIsLoading(searchRestaurant.loading);
    setIsFinish(searchRestaurant.isFinish);
    if (!_isEmpty(data)) {
      setListEntity(data);
      setTotalPage(searchRestaurant.totalPage);
    }
  }, [searchRestaurant]);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <TopMenu />
      <div className="container search-page">
        <div className="row">
          <Breadcrumb breadcrumbList={{ トップ: HOME_PAGE, レストラン: HOME_PAGE }} breadcrumbActive="レストラン検索" />
          <div className="col-12 d-flex justify-content-center search-result-content mb-3">
            <div className="ps-1">
              <div className="box-search-info mt-4">
                <div className="row row-search cursor-pointer" onClick={handleShow}>
                  <div className="col-6 d-flex justify-content-center p-0 border-right">
                    <i className="glyphicon icon-20 area me-1" />
                    <span className="search-value w-75">
                      {!_isEmpty(area) ? (_isArray(area) ? _join(area) : area) : "すべて"}
                    </span>
                  </div>
                  <div className="col-6 d-flex justify-content-center p-0">
                    <i className="glyphicon icon-20 purpose me-1" />
                    <span className="search-value w-75">
                      {!_isEmpty(purpose) ? (_isArray(purpose) ? _join(purpose) : purpose) : "すべて"}
                    </span>
                  </div>
                </div>
                <div className="row row-search cursor-pointer" onClick={handleShow}>
                  <div className="col-4 d-flex justify-content-center p-0 border-right">
                    <i className="glyphicon icon-20 calendar me-2" />
                    <span className="search-value">
                      {!_isEmpty(date)
                        ? `${moment(new Date(date.toString())).format(constants.MOMENT_FORMAT.MONTH_DAY_SLASH)}(${
                            constants.DAY_OF_WEEK_VN[moment(date).weekday()]
                          })`
                        : ""}
                    </span>
                  </div>
                  <div className="col-4 d-flex justify-content-center p-0 border-right">
                    <i className="glyphicon icon-20 clock me-2" />
                    <span className="search-value">{!_isEmpty(time) ? time : ""}</span>
                  </div>
                  <div className="col-4 d-flex justify-content-center p-0">
                    <i className="glyphicon icon-20 guest me-2" />
                    <span className="search-value">{!_isEmpty(numberOfPeople) ? `${numberOfPeople}名` : ""}</span>
                  </div>
                </div>
                <ButtonSubmit
                  className="btn btn-submit cursor-pointer"
                  onClick={handleShow}
                  btnName={i18n.t("form.search")}
                />
              </div>
              <div className="results-container">
                {!_isEmpty(listEntity) ? (
                  <>
                    <div className="row justify-content-between mt-4">
                      <div className="col-5 search-result-total">
                        <span>{totalPage || 0}軒のレストラン</span> <br />
                        <span>が掲載されています</span>
                      </div>
                      <div className="col-5">
                        <select className="form-select search-result-select">
                          {searchCondition.map((value, index) => (
                            <option key={index}>{value}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    {listEntity.map((item, index) => (
                      <div key={index} className="row justify-content-between mt-3">
                        <div className="restaurant-detail restaurant-item">
                          <RestaurantItem restaurantInfo={item} />
                        </div>
                      </div>
                    ))}

                    <div className="row d-flex flex-row-reverse">
                      <div className="col-12 back-to-top">
                        <i className="glyphicon icon-24 arrow-up-white cursor-pointer mx-1" onClick={handleBackToTop} />
                      </div>
                    </div>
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
    </>
  );
};

export default SearchResultPage;
