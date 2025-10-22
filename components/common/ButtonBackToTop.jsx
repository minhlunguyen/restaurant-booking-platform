import React, { useState } from "react";

export default function ButtonBackToTop() {
  const [visible, setVisible] = useState(false);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 400) {
      setVisible(true);
    } else if (scrolled <= 400) {
      setVisible(false);
    }
  };
  window.addEventListener("scroll", toggleVisible);

  return (
    <>
      {visible && (
        <div className="row d-flex flex-row-reverse">
          <div className="col-12 back-to-top">
            <i className="glyphicon icon-24 arrow-up-white cursor-pointer mx-1" onClick={handleBackToTop} />
          </div>
        </div>
      )}
    </>
  );
}
