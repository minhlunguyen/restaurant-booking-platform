import Head from "next/head";
import React from "react";
import PropTypes from "prop-types";
import constants from "utils/constants";

const Header = (props) => {
  const { title } = props;
  return (
    <Head>
      <meta charSet="UTF-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link
        rel="stylesheet"
        type="text/css"
        charSet="UTF-8"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
      />
      <link
        rel="stylesheet"
        type="text/css"
        href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
      />
      <title>{title}</title>
    </Head>
  );
};

Header.propTypes = {
  title: PropTypes.string
};

Header.defaultProps = {
  title: constants.BRAND_NAME
};

export default Header;
