import React from "react";
import CourseMenuRestaurant from "./CourseMenuRestaurant";
import Link from "next/link";
import { MENU_LIST_LINK } from "config/AllLink";

export default function CourseRestaurant(props) {
  const { courseInfo, restaurantId } = props;
  return (
    <>
      <div id="course" className="row pt-4 course-restaurant">
        <div className="col-12 px-0 d-flex align-items-center">
          <i className="glyphicon icon-24 icon-restaurant-menu cursor-pointer" />
          <span className="ms-2 title">
            <b>メニュー</b>
          </span>
        </div>
      </div>
      {courseInfo &&
        courseInfo.map((course, i) => {
          return <CourseMenuRestaurant key={i} courseInfo={course} />;
        })}
      <div className="row mt-4">
        <div className="col-12 px-0 text-center">
          <span className="ms-2 title-course">
            <Link href={MENU_LIST_LINK + `/?id=${restaurantId}`} passHref>
              <b>もっと見る</b>
            </Link>
          </span>
        </div>
      </div>
    </>
  );
}
