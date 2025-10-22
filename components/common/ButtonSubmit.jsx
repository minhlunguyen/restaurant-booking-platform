import React, { forwardRef } from "react";
import Loading from "components/common/Loading";

const ButtonSubmit = forwardRef(function ButtonSubmitRef(props, ref) {
  const { isLoading, btnName, disabled, className, onClick } = props;
  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      onClick={onClick ? onClick : null}
      className={className ? className : "btn btn-submit mt-1 " + (isLoading || disabled ? "disabled" : "")}
      type="submit"
    >
      {isLoading && <Loading />}
      <span>{btnName}</span>
    </button>
  );
});

ButtonSubmit.defaultProps = {
  isLoading: false,
  btnName: "Send",
  disabled: false,
  className: "",
  onClick: null
};

export default ButtonSubmit;
