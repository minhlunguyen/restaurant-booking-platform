import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import helpers from "utils/helpers";
import { getLatestReservationRequest } from "redux/actions/reservationAction";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import {
  MYPAGE_ACCOUNT_SETTING_LINK,
  MYPAGE_RESERVATION_HISTORY_LINK,
  FAVOURITE_LINK,
  HOME_PAGE,
  MYPAGE_PROFILE_LINK,
  TERMS_OF_SERVICE_LINK,
  PRIVACY_POLICY_LINK
} from "config/AllLink";
import Link from "next/link";
import CommonImage from "./CommonImage";
import { getUsageInfoListReset } from "redux/actions/employeeUsageInfoAction";
import { getResetListFavouriteRequest } from "redux/actions/favouriteAction";
import constants from "utils/constants";

export default function TopMenu(props) {
  const { logo = true, iconBack = false, label = "", handleChangeTab } = props;

  const router = useRouter();
  const dispatch = useDispatch();
  const [classMenu, setClassMenu] = useState("close-menu");
  const [userInfo, setUserInfo] = useState(null);
  const [latestReservationInfo, setLatestReservationInfo] = useState({});

  const { latestReservation } = useSelector((state) => state.reservation);

  const retScroll = () => {
    document.body.style.overflow = "";
  };
  const handleChangeMenu = () => {
    if (classMenu === "close-menu") {
      setClassMenu("show-menu");
      document.body.style.overflow = "hidden";
    } else {
      setClassMenu("close-menu");
      retScroll();
    }
  };
  const handleReset = () => {
    dispatch(getUsageInfoListReset());
    if (handleChangeTab) {
      handleChangeTab();
    }
  };
  const handleResetFavourite = () => {
    dispatch(getResetListFavouriteRequest());
  };
  useEffect(() => {
    document.body.style.overflow = "";
  }, []);
  useEffect(() => {
    setUserInfo(helpers.getUserLogged());
    dispatch(getLatestReservationRequest());
  }, [router.asPath, dispatch]);

  useEffect(() => {
    const data = _get(latestReservation, "data", {});
    if (!_isEmpty(data)) {
      setLatestReservationInfo(data);
    }
  }, [latestReservation]);

  const logout = () => {
    helpers.eventGA({
      action: constants.EVENT_GA_NAME.logout,
      paramsSet: { user_id: helpers.getUserLogged()._id }
    });
    helpers.userLogout();
  };

  return (
    <>
      <div className={`overlay ${classMenu}`}>
        <div className="container">
          <div className="row menu-content">
            <i onClick={() => handleChangeMenu()} className="glyphicon m-3 close-white cursor-pointer" />
            <div className="overlay-content">
              <div className="row">
                <div className="col-2 ms-2 ps-2">
                  <div className="control-menu-avatar">
                    <Image src="/images/avatar.png" alt="" layout="fill" />
                  </div>
                </div>
                <div className="col-8 ms-2 mt-1">
                  <b className="text-white">{`${userInfo?.firstName || ""} ${userInfo?.lastName || ""}`}</b>
                  <br />
                  <Link href={MYPAGE_PROFILE_LINK} passHref>
                    <small className="text-white-50 cursor-pointer" onClick={() => handleChangeMenu()}>
                      プロフィール
                    </small>
                  </Link>
                </div>
              </div>
              {!_isEmpty(latestReservationInfo) && (
                <div className="row mt-4 mb-4">
                  <div className="col-12 ps-2">
                    <div className="leftmenu-order-content cursor-pointer" onClick={() => handleChangeMenu()}>
                      <Link href={helpers.getLinkOrderDetail(latestReservationInfo._id)} passHref>
                        <div className="col-12 mb-2 pb-1">
                          <div className="row">
                            <div className="col-2 leftmenu-order-image me-3 ms-3">
                              <div className="leftmenu-order-small">
                                {latestReservationInfo?.restaurantInfo?.photos &&
                                  latestReservationInfo?.restaurantInfo?.photos.length > 0 && (
                                    <CommonImage
                                      src={latestReservationInfo.restaurantInfo?.photos?.[0]}
                                      alt=""
                                      layout="fill"
                                    />
                                  )}
                              </div>
                            </div>
                            <div className="col-8 pe-0" style={{ marginTop: ".7rem" }}>
                              <div className="">
                                <span className="leftmenu-order-badge mr-1">今後の予約</span>
                                <span className="leftmenu-order-address">
                                  {latestReservationInfo?.restaurantInfo?.name || ""}
                                </span>{" "}
                              </div>
                              <div className="leftmenu-order-desc mt-2">
                                <>
                                  <span className="float-start">
                                    {helpers.formatVistingDate(latestReservationInfo)}
                                  </span>
                                  <span className="float-end me-3">
                                    {latestReservationInfo?.bookingInfo?.bookingPrice
                                      ? `${helpers.formatCurrencyVND(
                                          latestReservationInfo?.bookingInfo?.bookingPrice
                                        )}円`
                                      : ""}
                                  </span>
                                </>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
              <div className="row mt-4">
                <div className="col-12 ps-2 mb-3" onClick={() => handleReset()}>
                  <div className="align-items-center" onClick={() => handleChangeMenu()}>
                    <Link href={MYPAGE_RESERVATION_HISTORY_LINK} passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 order-history me-2" />
                        <span className="leftmenu-item-title">予約履歴</span>
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="col-12 ps-2 mb-3" onClick={() => handleResetFavourite()}>
                  <div className="align-items-center" onClick={() => handleChangeMenu()}>
                    <Link href={FAVOURITE_LINK} passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 favourite me-2" />
                        <span className="leftmenu-item-title">お気に入り</span>
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="col-12 ps-2 mb-3">
                  <div className="align-items-center" onClick={() => handleChangeMenu()}>
                    <Link href={MYPAGE_ACCOUNT_SETTING_LINK} passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 profile me-2" />
                        <span className="leftmenu-item-title">アカウント情報</span>
                      </a>
                    </Link>
                  </div>
                  <div className="line-bottom" />
                </div>
                <div className="col-12 ps-2 mb-3">
                  <div className="align-items-center">
                    <Link href={TERMS_OF_SERVICE_LINK} passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 term me-2" />
                        <span className="leftmenu-item-title">利用規約</span>
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="col-12 ps-2 mb-3">
                  <div className="align-items-center">
                    <Link href={PRIVACY_POLICY_LINK} passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 privacy-policy me-2" />
                        <span className="leftmenu-item-title">プライバシーポリシー</span>
                      </a>
                    </Link>
                  </div>
                </div>
                <div className="col-12 ps-2 mb-3">
                  <div className="align-items-center">
                    <Link href="#" passHref>
                      <a className="d-flex flex-row">
                        <i className="glyphicon icon-20 customer-service me-2" />
                        <span className="leftmenu-item-title">顧客サービス</span>
                      </a>
                    </Link>
                  </div>
                  <div className="line-bottom" />
                </div>
                <div className="col-12 ps-2 mb-3">
                  <div className="align-items-center">
                    <a className="d-flex flex-row cursor-pointer" onClick={logout}>
                      <i className="glyphicon icon-20 signout me-2" />
                      <span className="leftmenu-item-title">サインアウト</span>
                    </a>
                  </div>
                </div>

                <div className="col-12 copy-right">
                  <span className="copy-right-text">©2022 {constants.BRAND_NAME} inc. All rights reserved.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {logo ? (
        <div className="container top-menu">
          <i onClick={() => handleChangeMenu()} className="glyphicon icon-menu heart-outline cursor-pointer" />
          <Link href={HOME_PAGE} passHref>
            <div className="bg-img cursor-pointer">
              <Image src={"/img/brand-logo@2x.svg"} alt="" layout="fill" />
            </div>
          </Link>
        </div>
      ) : iconBack ? (
        <div className="bg-header d-flex justify-content-center bg-white">
          <div className="arrow-back">
            <i onClick={() => handleChangeMenu()} className="glyphicon arrow-left"></i>
          </div>
          {label && (
            <div className="label-top-menu">
              <b>{label}</b>
            </div>
          )}
        </div>
      ) : (
        <div className="tab-menu container row">
          <div className="col-12 top-bg">
            <div className="icon-menu-control">
              <i onClick={() => handleChangeMenu()} className="glyphicon control-menu-outline cursor-pointer" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
