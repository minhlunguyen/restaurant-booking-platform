import React from "react";
import Slider from "react-slick";
import _isEmpty from "lodash/isEmpty";
import CommonImage from "components/common/CommonImage";
export default function SliderCustom(props) {
  const { img, video, heightVideo = 267, title = "" } = props;
  SliderCustom.defaultProps = {
    alt: ""
  };
  const settingsSlider = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    arrows: false,
    appendDots: (dots) => (
      <div
        style={{
          marginBottom: "20px"
        }}
      >
        <ul> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={{
          width: "95%",
          height: "3px",
          margin: "0 2px 0 0",
          borderRadius: "5px",
          backgroundColor: "rgba(255, 255, 255, 0.5)"
        }}
      ></div>
    )
  };
  return (
    <div className="slideBox">
      {!_isEmpty(title) && <div className="slide-image-title">{title}</div>}

      <Slider {...settingsSlider}>
        {video &&
          video.map((item, i) => {
            return (
              <video key={i} src={item} width="375" height={heightVideo} controls>
                {" "}
              </video>
            );
          })}
        {img &&
          img.map((item, i) => {
            return (
              <div className="slide-image" key={i}>
                <CommonImage src={item} layout="fill" alt="" />
              </div>
            );
          })}
      </Slider>
    </div>
  );
}
