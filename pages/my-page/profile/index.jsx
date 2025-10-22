import React, { useEffect, useState } from "react";
import BackgroundTop from "components/common/BackgroundTop";
import ProfileForm from "components/user/ProfileForm";
import { getUserProfileRequest, userProfileUpdateReset } from "redux/actions/userAction";
import { useDispatch, useSelector } from "react-redux";
import { MYPAGE_ACCOUNT_SETTING_LINK, REGISTRATION_COMPLETE } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import helpers from "utils/helpers";
import Router, { useRouter } from "next/router";
import Image from "next/image";
import i18n from "i18n";
import constants from "utils/constants";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [userInfo, setUserInfo] = useState({});
  const [isFirstLogin, setIsFirstLogin] = useState(true);
  const { firstTime, callBack } = router.query;

  useEffect(() => {
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      Router.push("/signin");
    } else {
      dispatch(getUserProfileRequest());
    }
  }, [dispatch]);
  useEffect(() => {
    setIsFirstLogin(!helpers.isFinishedProfile());
  }, []);
  const { userProfile } = useSelector((state) => state.user);
  useEffect(() => {
    const data = _get(userProfile, "data", {});
    if (!_isEmpty(data)) {
      helpers.storeUserLogged(data);
      setUserInfo(data);
    }
    if (userProfile.updateSuccess) {
      dispatch(userProfileUpdateReset());
      if (isFirstLogin) {
        helpers.eventGA({
          action: constants.EVENT_GA_NAME.complete_profile,
          paramsSet: { user_id: helpers.getUserLogged()._id }
        });
      }
      if (firstTime) {
        Router.push(REGISTRATION_COMPLETE);
      } else {
        helpers.toastify(i18n.t("message.userProfileUpdateSuccess"), "success");
        if (callBack) {
          Router.replace(callBack);
        } else {
          Router.replace("/");
        }
      }
    }
  }, [userProfile, firstTime, callBack, dispatch, isFirstLogin]);

  return (
    <>
      {!_isEmpty(userInfo) && (
        <div className="container my-page">
          <div className="row">
            <BackgroundTop link={callBack ? callBack : MYPAGE_ACCOUNT_SETTING_LINK} replace />
            <div className="col-12 d-flex justify-content-center">
              <div className="modal-form">
                <h1 className="profile-title">プロフィール </h1>
                <div className="profile-avatar mt-3">
                  <Image src="/images/avatar.png" alt="" layout="fill" />
                </div>
                <div className="sign-form">
                  <ProfileForm data={userInfo} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfilePage;
