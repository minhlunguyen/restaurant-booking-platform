import React from "react";
import Link from "next/link";

TopBackgroundSearch.defaultProps = {
  title: "",
  link: ""
};
export default function TopBackgroundSearch(props) {
  const { title, link } = props;

  return (
    <div className="bg-search-header">
      {link && (
        <>
          <Link href={link} passHref>
            <div className="close">
              <i className="glyphicon close-outline"></i>
            </div>
          </Link>
          <div className="title-header">
            <span>レストラン検索</span>
          </div>
        </>
      )}
    </div>
  );
}
