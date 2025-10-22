import React from "react";
import _isEmpty from "lodash/isEmpty";
import constants from "utils/constants";

export default function BookingDetails({ entity, companyInfo, employeeInfo, ...props }) {
  if (_isEmpty(entity)) {
    entity = {
      numberOfVisitors: 0,
      purposeMeal: "-",
      ownParticipants: "-",
      nameOtherCompany: "-",
      otherParticipants: "-",
      paymentMethod: "-"
    };
  }
  if (_isEmpty(companyInfo)) {
    companyInfo = {
      companyName: "-"
    };
  }
  if (_isEmpty(employeeInfo)) {
    employeeInfo = {
      firstName: "",
      lastName: ""
    };
  }

  return (
    <section className="section-box booking-detail">
      <div className="item">
        <div className="icon visitor">人数</div>
        <div className="content">{entity.numberOfVisitors}名</div>
      </div>
      <div className="item">
        <div className="icon purpose">利用目的</div>
        <div className="content">
          <table>
            <tbody>
              {!_isEmpty(entity.purpose) && (
                <tr>
                  <td>{constants.PURPOSE_TEXT[entity.purpose]}</td>
                  <td />
                </tr>
              )}
              {!_isEmpty(entity.purposeMeal) && (
                <tr>
                  <td width="100">会食目的 :</td>
                  <td>{entity.purposeMeal || "-"}</td>
                </tr>
              )}
              {!_isEmpty(entity.ownParticipants) && (
                <tr>
                  <td>社内参加者 :</td>
                  <td>{entity.ownParticipants || "-"}</td>
                </tr>
              )}
              {!_isEmpty(entity.nameOtherCompany) && (
                <tr>
                  <td>相手会社名 :</td>
                  <td>{entity.nameOtherCompany || "-"}</td>
                </tr>
              )}
              {!_isEmpty(entity.otherParticipants) && (
                <tr>
                  <td>社外参加者 :</td>
                  <td>{entity.otherParticipants || "-"}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="item">
        <div className="icon payment">支払い方法</div>
        <div className="content">{constants.PAYMENT_METHOD[entity.paymentMethod]}</div>
      </div>
    </section>
  );
}
