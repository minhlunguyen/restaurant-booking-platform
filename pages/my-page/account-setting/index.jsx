import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Router, { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import helpers from "utils/helpers";
import TopMenu from "components/common/TopMenu";
import Breadcrumb from "components/common/Breadcrumb";
import Link from "next/link";
import { HOME_PAGE, MYPAGE_PROFILE_LINK, MYPAGE_RESET_PASSWORD_LINK } from "config/AllLink";

const AccountSetting = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const id = router.query.id;

  useEffect(() => {
    if (!router.isReady) return;

    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    }
  }, [router.isReady, dispatch, id]);

  return (
    <>
      <TopMenu />
      <div className="container account-setting px-0">
        <>
          <Breadcrumb breadcrumbList={{ トップ: HOME_PAGE }} breadcrumbActive="アカウント情報" />
          <div className="row mx-0">
            <div className="col-12 fo-24 p-3">
              <b>アカウント情報</b>
            </div>
          </div>
          <div className="row mx-0 bg-white px-3 fo-14">
            <Link href={MYPAGE_PROFILE_LINK} passHref>
              <div className="col-12 d-flex align-items-center cursor-pointer p-3 px-0">
                <b>プロフィール編集</b> <i className="glyphicon icon-20 arrow-right ms-auto" />
              </div>
            </Link>
            <div className="col-12 line-dash"></div>
            <Link href={MYPAGE_RESET_PASSWORD_LINK} passHref>
              <div className="col-12 d-flex align-items-center cursor-pointer p-3 px-0">
                <b>パスワードを変更する</b> <i className="glyphicon icon-20 arrow-right ms-auto" />
              </div>
            </Link>
            <div className="col-12 line-dash"></div>
            <div className="col-12 d-flex align-items-center cursor-pointer p-3 px-0">
              <b>通知設定</b> <i className="glyphicon icon-20 arrow-right ms-auto" />
            </div>
          </div>
        </>
      </div>
    </>
  );
};

export default AccountSetting;
