import React from "react";

export default function Rating({ voted, disableText, showCount, totalCount, ...props }) {
  Rating.defaultProps = {
    voted: false,
    disableText: false,
    showCount: false,
    totalCount: "0"
  };
  const text = voted ? "レビューを送した : " : "タップして評価 : ";
  const withStyle = `stars-container stars-${Number(totalCount) * 10 * 2}`;
  return (
    <div className="top-line rating">
      {!disableText && { text }}
      <span className={withStyle}>★★★★★</span>
      {showCount && <strong>{totalCount}</strong>}
    </div>
  );
}
