import React from "react";
import Link from "next/link";

export default function Breadcrumb(props) {
  const { breadcrumbList, breadcrumbActive } = props;
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb fo-12">
        {breadcrumbList &&
          Object.keys(breadcrumbList).map((key) => {
            return (
              <Link key={"link-" + key} href={breadcrumbList[key]} passHref>
                <li key={key} className="breadcrumb-item cursor-pointer">
                  {key}
                </li>
              </Link>
            );
          })}
        {breadcrumbActive && (
          <li className="breadcrumb-item active" aria-current="page">
            {breadcrumbActive}
          </li>
        )}
      </ol>
    </nav>
  );
}
