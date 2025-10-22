import React from "react";
import ItemMenuRestaurant from "components/menu/ItemMenuRestaurant";

export default function CourseMenuList(props) {
  const { commonList } = props;
  return (
    <>
      <div id="common" className="common-restaurant">
        <div className="row mt-4">
          <div className="col-12 px-0 d-flex align-items-center">
            <span className="title">
              <b>料理</b>
            </span>
          </div>
        </div>
        {commonList &&
          commonList.map((common, i) => {
            return (
              <ItemMenuRestaurant
                key={i}
                name={common?.menuName}
                detail={common?.menuDetail}
                price={common?.menuPrice}
              />
            );
          })}
      </div>
    </>
  );
}
