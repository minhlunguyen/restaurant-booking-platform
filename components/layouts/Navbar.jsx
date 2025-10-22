import React from "react";
import { HOME_PAGE } from "config/AllLink";
import Link from "next/link";
import constants from "utils/constants";
function Navbar() {
  return (
    <>
      <div className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link href={HOME_PAGE} passHref>
            <a className="navbar-brand d-flex align-items-center">
              <strong>{constants.BRAND_NAME}</strong>
            </a>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Navbar;
