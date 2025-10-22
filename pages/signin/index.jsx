import React, { useEffect } from "react";
import LoginForm from "components/user/LoginForm";
import helpers from "utils/helpers";
import BackgroundTop from "components/common/BackgroundTop";
import Image from "next/image";
import Link from "next/link";
import { PRIVACY_POLICY_LINK, TERMS_OF_SERVICE_LINK } from "config/AllLink";

function SignInPage() {
  useEffect(() => {
    helpers.checkIsLogged();
  }, []);
  return (
    <>
      <div className="container sign-page">
        <div className="row">
          <BackgroundTop />
          <div className="col-12 d-flex justify-content-center">
            <div className="modal-form">
              <div className="bg-img">
                <Image src={"/img/brand-logo@2x.svg"} alt="" layout="fill" />
              </div>
              <div className="sign-form">
                <LoginForm />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 login-bottom-text">
            <div className="text-center ">
              当社の
              <Link href={TERMS_OF_SERVICE_LINK} passHref>
                <b className="text-black cursor-pointer">利用規約</b>
              </Link>
              と
              <Link href={PRIVACY_POLICY_LINK} passHref>
                <b className="text-black cursor-pointer">プライバシーポリシー</b>
              </Link>
              に 同意の上ご利用ください。{" "}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignInPage;
