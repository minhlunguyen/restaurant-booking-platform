import React, { useState } from "react";

const InputPassword = ({ field, label, name, value, form: { touched, errors }, ...props }) => {
  const [typePassword, setTypePassword] = useState("password");
  const [classEyes, setClassEyes] = useState("glyphicon eyes-close");
  const handleChangePassword = () => {
    typePassword === "password" ? setTypePassword("text") : setTypePassword("password");
    classEyes === "glyphicon eyes-close" ? setClassEyes("glyphicon eyes-open") : setClassEyes("glyphicon eyes-close");
  };
  return (
    <div className="form-group position-relative">
      <label htmlFor={field.name} className="input-required">
        {label}
      </label>
      <input
        type={typePassword}
        {...field}
        {...props}
        className={errors[field.name] && touched[field.name] && "error"}
      />
      <span className="input-group-btn">
        <button className="btn reveal" type="button" onClick={handleChangePassword}>
          <i className={classEyes} />
        </button>
      </span>
      {errors[field.name] && touched[field.name] && <div className="input-feedback">{errors[field.name]}</div>}
    </div>
  );
};

export default InputPassword;
