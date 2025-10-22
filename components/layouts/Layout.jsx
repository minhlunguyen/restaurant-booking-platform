import Header from "components/layouts/Header";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Router, { useRouter } from "next/router";
import { useEffect, useState } from "react";
import helpers from "utils/helpers";
import _isEmpty from "lodash/isEmpty";
import _includes from "lodash/includes";
import { SETTING_PASSWORD_COMPLETE, REGISTRATION_COMPLETE, MYPAGE_RESET_EMAIL_COMPLETE } from "config/AllLink";
import constants from "utils/constants";

const Layout = (props) => {
  const [isLoadingComponent, setIsLoadingComponent] = useState(true);

  const { children } = props;

  const router = useRouter();

  useEffect(() => {
    const isVisit = _includes(
      [SETTING_PASSWORD_COMPLETE, REGISTRATION_COMPLETE, MYPAGE_RESET_EMAIL_COMPLETE],
      router.pathname
    );
    const body = document.querySelector("body");
    if (isVisit) {
      body.classList.add("middle-page");
    } else {
      body.className = "";
    }
  }, [router.pathname]);

  useEffect(() => {
    const paramsSet = { user_id: helpers.getUserLogged()?._id || "" };
    helpers.eventCustomDataGA(constants.EVENT_GA_NAME.pageview, router.asPath, paramsSet);
  }, [router.asPath]);

  useEffect(() => {
    if (!helpers.urlExists(router.asPath)) {
      const userInfo = helpers.getUserLogged();
      if (_isEmpty(userInfo)) {
        Router.push("/signin");
      } else {
        if (!_includes(["/my-page/profile/"], router.asPath) && !helpers.isFinishedProfile()) {
          Router.push("/my-page/profile");
        } else {
          setIsLoadingComponent(false);
        }
      }
    } else {
      setIsLoadingComponent(false);
    }
  }, [router.asPath]);

  return (
    <>
      {isLoadingComponent ? (
        <div />
      ) : (
        <>
          <Header />
          <main>
            {children}
            <ToastContainer
              position="top-right"
              autoClose={8000}
              hideProgressBar={false}
              newestOnTop={false}
              draggable={false}
              pauseOnVisibilityChange
              closeOnClick
              pauseOnHover
            />
          </main>
        </>
      )}
    </>
  );
};

export default Layout;
