import React from "react";
import _isEmpty from "lodash/isEmpty";
import helpers from "utils/helpers";

export default function ContactDetails({ employeeInfo, ...props }) {
  if (_isEmpty(employeeInfo)) {
    employeeInfo = {
      firstName: "",
      lastName: ""
    };
  }

  return (
    <section className="contact-detail text-break">
      <h3>あなたの情報</h3>
      <div className="content">
        <ul>
          <li className="icon people">名前</li>
          <li>{helpers.getFullName(employeeInfo)}</li>
        </ul>
        <ul>
          <li className="icon email">Eメール</li>
          <li>{employeeInfo.email}</li>
        </ul>
        <ul>
          <li className="icon phone">電話番号</li>
          <li>{employeeInfo.phone}</li>
        </ul>
      </div>
    </section>
  );
}
