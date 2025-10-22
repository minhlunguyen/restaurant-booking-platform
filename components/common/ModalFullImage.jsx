import React, { useState, useEffect } from "react";
import { Button, Modal, Container, Row, Col } from "react-bootstrap";
import PropTypes from "prop-types";
import CommonImage from "./CommonImage";

const ModalFullImage = (input) => {
  const { urlImage, showModal, setShowModal } = input;
  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <div className="">
      <Modal show={showModal} onHide={handleClose} className={"modal fade modal-image-fullscreen"} centered>
        <Modal.Body>
          <div className="full-image">
            <i className="glyphicon icon-close" onClick={() => handleClose()} />
            <CommonImage src={urlImage} width="100%" height="100%" layout="responsive" alt="" />
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

ModalFullImage.propTypes = {
  urlImage: PropTypes.string.isRequired
};

ModalFullImage.defaultProps = {
  urlImage: ""
};

export default ModalFullImage;
