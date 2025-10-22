import React, { useEffect } from "react";
import Router from "next/router";
import { HOME_PAGE } from "config/AllLink";

const BookingPage = () => {
  useEffect(() => {
    Router.push(HOME_PAGE);
  }, []);

  return <></>;
};

export default BookingPage;
