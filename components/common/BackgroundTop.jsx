import React from "react";
import Link from "next/link";

BackgroundTop.defaultProps = {
  link: ""
};
export default function BackgroundTop(props) {
  const { link, label, replace = false } = props;

  return (
    <div className="bg-header d-flex justify-content-center bg-white">
      {link && (
        <Link href={link} passHref replace={replace ? replace : false}>
          <div className="arrow-back">
            <i className="glyphicon arrow-left"></i>
          </div>
        </Link>
      )}
      {label && (
        <div className="label-top-menu">
          <b>{label}</b>
        </div>
      )}
    </div>
  );
}
