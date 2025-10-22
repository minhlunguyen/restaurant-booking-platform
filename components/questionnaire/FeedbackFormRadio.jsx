import React from "react";

export default function FeedbackFormRadio(props) {
  const { name, onChange } = props;
  return (
    <div className="radio-label-vertical-wrapper d-flex justify-content-center">
      {(() => {
        let input = [];
        for (let i = 1; i <= 5; i++) {
          input.push(
            <label className="radio-label-vertical">
              <input className="form-check-input" type="radio" name={name} value={i} onChange={onChange} />
              {i}
            </label>
          );
        }
        return input;
      })()}
    </div>
  );
}
