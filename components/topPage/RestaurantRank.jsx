import React, { useEffect, useState } from "react";
import TabLine from "../common/TabLine";
import constants from "utils/constants";
import _isEqual from "lodash/isEqual";

export default function RestaurantRank(props) {
  const { area } = props;
  const [indexArea, setIndexArea] = useState(null);
  useEffect(() => {
    constants.AREA_TOP_FILTER_VALUE.map((item, index) => {
      if (_isEqual(item, area?.split(","))) {
        setIndexArea(index);
      }
    });
  }, [area]);
  return (
    <div className="row">
      <div className="col-12 px-3 mb-3">
        <b className="fo-24">人気のレストランランキング</b>
        {area && (
          <>
            <br />
            <b className="fo-20 text-color-777">{constants.AREA_TOP_FILTER_NAME[indexArea]}</b>
          </>
        )}
      </div>
      <div className="col-12 px-3 fo-12 mb-1">
        <TabLine
          data={[
            {
              class: "active",
              href: "#restaurant",
              content: "通常のランキング"
            },
            {
              class: "",
              href: "#restaurant",
              content: "売上ランキング"
            },
            {
              class: "",
              href: "#restaurant",
              content: "レビューランキング"
            }
          ]}
        />
      </div>
    </div>
  );
}
