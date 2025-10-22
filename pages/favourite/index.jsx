import React, { useEffect, useState } from "react";
import Loading from "components/common/Loading";
import {
  getListFavouriteRequest,
  getResetListFavouriteRequest,
  deleteFavouriteRequest,
  deleteFavouriteReset
} from "redux/actions/favouriteAction";
import { useDispatch, useSelector } from "react-redux";
import { SIGN_IN_LINK, RESTAURANT_DETAIL_LINK, FAVOURITE_LINK } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import constants from "utils/constants";
import { useRouter } from "next/router";
import Link from "next/link";
import CommonImage from "components/common/CommonImage";
import { Modal } from "react-bootstrap";
import PaginationLazyLoad from "components/pagination/LazyLoad";
import BackToPreviousPage from "components/common/BackToPreviousPage";

const FavoritePage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(null);
  const [favouriteListData, setFavouriteListData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFinish, setIsFinish] = useState(false);
  const { listFavourite, deleteFavourite } = useSelector((state) => state.favourite);

  useEffect(() => {
    if (router.isReady) {
      setFavouriteListData({});
    }
  }, [router]);

  useEffect(() => {
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      router.push(SIGN_IN_LINK);
    }
  }, [router]);

  useEffect(() => {
    const data = _get(listFavourite, "data", []);
    setIsLoading(listFavourite.loading);
    setIsFinish(listFavourite.isFinish);
    if (!_isEmpty(data)) {
      setFavouriteListData(data);
    }
  }, [listFavourite]);

  const handlePagingLoad = (params) => {
    dispatch(getListFavouriteRequest(params));
  };

  const config = {
    params: {
      limit: constants.PAGINATION_DEFAULT.FAVOURITE.LIMIT,
      page: constants.PAGINATION_DEFAULT.FAVOURITE.PAGE
    },
    func: handlePagingLoad,
    data: listFavourite
  };

  const [refObserver] = PaginationLazyLoad(config);

  useEffect(() => {
    if (!_isEmpty(deleteFavourite.data)) {
      dispatch(deleteFavouriteReset());
      router.push(FAVOURITE_LINK);
      dispatch(getResetListFavouriteRequest());
    }
  }, [deleteFavourite, dispatch, router]);

  const handleViewRestaurant = (item) => {
    handleSendGAVewRestaurant(item);
    setShow(false);
    router.push(`${RESTAURANT_DETAIL_LINK}?id=${item.restaurantId}`);
  };

  const handleRemoveFavourite = (item) => {
    dispatch(deleteFavouriteRequest({ id: item._id }));
    setShow(false);
  };
  const handleSendGAVewRestaurant = (item) => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.view_restaurant,
      paramsSet: { user_id: helpers.getUserLogged()._id },
      params: {
        reference_page: constants.REFERENCE_PAGE.favorite,
        restaurant_id: item.restaurantInfo?._id,
        restaurant_username: item.restaurantInfo?.name
      }
    });
  };
  return (
    <div className="container">
      <BackToPreviousPage label="お気に入り" />
      <div className="row">
        <div className="col-12 d-flex justify-content-center favourite-page text-break">
          <div className="section-box basic-info">
            {_isEmpty(favouriteListData) && !isLoading && (
              <section className="item">
                <div className="row">データなし</div>
              </section>
            )}
            {favouriteListData.length > 0 &&
              favouriteListData.map((item, index) => (
                <div key={index} className="row mb-4">
                  <div className="left" onClick={() => handleSendGAVewRestaurant(item)}>
                    {item?.restaurantInfo?.photos && item?.restaurantInfo?.photos.length > 0 && (
                      <Link href={`${RESTAURANT_DETAIL_LINK}?id=${item.restaurantInfo?._id}`}>
                        <a>
                          <CommonImage
                            className="cursor-pointer"
                            src={item.restaurantInfo?.photos?.[0]}
                            alt={item.restaurantInfo?.name}
                            layout="responsive"
                            width="3x"
                            height="2x"
                          />
                        </a>
                      </Link>
                    )}
                  </div>
                  <div className="right mt-2">
                    <span onClick={() => handleSendGAVewRestaurant(item)}>
                      <Link href={`${RESTAURANT_DETAIL_LINK}?id=${item.restaurantInfo?._id}`} passHref>
                        <h3 className="cursor-pointer">{item.restaurantInfo?.name || ""}</h3>
                      </Link>
                    </span>
                    <div className="station d-flex flex-row">
                      <span>{item.restaurantInfo?.area || ""}</span>
                      <span className="ico-train">{item.restaurantInfo?.nearestStation || ""}</span>
                      <i
                        className="glyphicon icon-20 more ms-auto cursor-pointer"
                        onClick={() => {
                          setShow(true);
                          setSelected(item);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
        {!isFinish && (
          <div ref={refObserver} className="load-more" style={{ width: "100%" }}>
            {isLoading && (
              <div className="d-flex justify-content-center page-loading">
                <Loading />
              </div>
            )}
          </div>
        )}
      </div>

      <Modal
        show={show}
        fullscreen={true}
        onHide={() => setShow(false)}
        className={"modal modal-bottom fade modal-favourite"}
      >
        <Modal.Body>
          <div className="row">
            <div className="col-12 mb-4 mt-1">
              <a
                className="d-flex flex-row cursor-pointer"
                href={void 0}
                onClick={() => handleViewRestaurant(selected)}
              >
                <i className="glyphicon icon-20 eat me-2" />
                <span className="leftmenu-item-title font-w-500">レストランを見る</span>
              </a>
            </div>
            <div className="col-12">
              <a
                className="d-flex flex-row cursor-pointer"
                href={void 0}
                onClick={() => handleRemoveFavourite(selected)}
              >
                <i className="glyphicon icon-20 favourite-2 me-2" />
                <span className="leftmenu-item-title font-w-500">お気に入りから削除</span>
              </a>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default FavoritePage;
