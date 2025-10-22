import React, { useState } from "react";
import Helper from "utils/helpers";

export default function TabLineLink(props) {
  const { data, setTabSelected } = props;
  const [dataTab, setDataTab] = useState(data);

  const handleChangeStatus = (index) => {
    const dataTabTemp = Helper.deepCloneObject(data);
    setTabSelected(dataTabTemp[index].key);
    dataTabTemp.map((item, i) => {
      dataTabTemp[i].class = "";
    });
    dataTabTemp[index].class = "active";
    setDataTab(dataTabTemp);
  };

  return (
    <div className="tab-line">
      {dataTab &&
        dataTab.map((item, i) => {
          return (
            <span key={i} className={item.class} onClick={() => handleChangeStatus(i)}>
              {item.content}{" "}
            </span>
          );
        })}
    </div>
  );
}
