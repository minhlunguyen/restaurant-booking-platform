import React from "react";
import Image from "next/image";
export default function CommonImage({ alt, ...props }) {
  CommonImage.defaultProps = {
    alt: ""
  };
  const imageLoader = ({ src }) => {
    return src;
  };
  return <Image {...props} loader={imageLoader} alt={alt} />;
}
