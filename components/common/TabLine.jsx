import React, { useState } from "react";
import Helper from "utils/helpers";

export default function TabLine(props) {
  const { data } = props;
  const [dataTab, setDataTab] = useState(data);

  const handleChangeStatus = (key) => {
    const dataTabTemp = Helper.deepCloneObject(data);
    dataTabTemp.map((item, i) => {
      dataTabTemp[i].class = "";
    });
    dataTabTemp[key].class = "active";
    setDataTab(dataTabTemp);
  };

  return (
    <div className="tab-line">
      {dataTab &&
        dataTab.map((item, i) => {
          return (
            <a key={i} className={item.class} href={item.href} onClick={() => handleChangeStatus(i)}>
              {item.content}
            </a>
          );
        })}
    </div>
  );
}
