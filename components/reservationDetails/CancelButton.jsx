import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { putEmployeeReservationChangeCancelledStatusRequest } from "redux/actions/employeeReservationChangeStatusAction";
import constants from "utils/constants";
import Loading from "components/common/Loading";
import PopupConfirm from "components/common/PopupConfirm";

export default function CancelButton({ orderStatus, id, ...props }) {
  const statusReserved = constants.RESERVATION_STATUS_KEYWORD.Reserved;

  const dispatch = useDispatch();
  const [entity, setEntity] = useState({});
  const [getOrderStatus, setGetOrderStatus] = useState(statusReserved); // Reserved as default
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (orderStatus !== statusReserved) {
    return "";
  }

  const handleUpdateOrderStatusCancelled = () => {
    setIsLoading(true);
    dispatch(putEmployeeReservationChangeCancelledStatusRequest({ id: id }));
  };

  return (
    <>
      {isLoading ? (
        <div className="d-flex justify-content-center loading">
          <Loading />
        </div>
      ) : (
        <>
          <div className="button-handler">
            <h3 onClick={(e) => setShowConfirm(true)}>
              <span>キャンセル</span>
            </h3>
          </div>
          <PopupConfirm
            title="注文をキャンセル"
            content="ご注文のキャンセルをしてよろしいですか?"
            showConfirm={showConfirm}
            setShowConfirm={setShowConfirm}
            onOk={handleUpdateOrderStatusCancelled}
          />
        </>
      )}
    </>
  );
}
