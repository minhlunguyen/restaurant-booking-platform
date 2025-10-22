import React from "react";
import TabLineLink from "../common/TabLineLink";
import { HOME_PAGE } from "config/AllLink";

export default function ButtonListRestaurant(props) {
  const { setTabSelected } = props;
  return (
    <TabLineLink
      data={[
        {
          class: "active",
          content: "TOP",
          key: "top"
        },
        {
          class: "",
          content: "レストラン情報",
          key: "description"
        },
        {
          class: "",
          content: "メニュー",
          key: "course"
        },
        {
          class: "",
          content: "アクセス",
          key: "location"
        }
      ]}
      setTabSelected={setTabSelected}
    />
  );
}
