import React from "react";
import _isEmpty from "lodash/isEmpty";
import CommonImage from "./CommonImage";
import Image from "next/image";
import { IMAGE_DEFAULT } from "config/Image";

SpaceImage.defaultProps = {
  spaceInfo: {}
};

export default function SpaceImage(props) {
  const { spaceInfo } = props;
  return !_isEmpty(spaceInfo.images) ? (
    <>
      <CommonImage src={spaceInfo?.images[0]} alt="" layout="fill" />
    </>
  ) : (
    <>
      <Image src={IMAGE_DEFAULT.imageOrderHistoryHome} alt="" layout="fill" />
    </>
  );
}
