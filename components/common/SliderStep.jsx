import React from "react";
import ReactSlider from "react-slider";

export default function SliderStep({ onChange, currentIndex, name, defaultValue }) {
  return (
    <ReactSlider
      name={name}
      className="vertical-slider mt-3"
      markClassName="example-mark"
      onChange={onChange}
      trackClassName="example-track"
      defaultValue={defaultValue}
      value={currentIndex}
      min={0}
      max={4}
      marks
      renderMark={(props) => {
        if (props.key < currentIndex) {
          props.className = "example-mark example-mark-completed";
        } else if (props.key === currentIndex) {
          props.className = "example-mark example-mark-active";
        }
        return <span {...props} />;
      }}
      orientation="horizontal"
    />
  );
}
