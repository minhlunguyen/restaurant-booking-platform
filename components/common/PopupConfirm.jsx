import React, { useState, useEffect } from "react";
import { Button, Modal, Container, Row, Col } from "react-bootstrap";
import PropTypes from "prop-types";

const PopupConfirm = (input) => {
  const { title, content, showConfirm, setShowConfirm, onOk } = input;
  const [show, setShow] = useState(showConfirm || false);
  const handleClose = () => {
    setShowConfirm(false);
    setShow(false);
  };

  useEffect(() => {
    setShow(showConfirm);
  }, [showConfirm]);

  const handleOk = () => {
    onOk();
    setShowConfirm(false);
    setShow(false);
  };

  return (
    <div className="">
      <Modal show={show} onHide={handleClose} className={"modal fade modal-confirm"} centered size="sm">
        <Modal.Header closeButton={false}>
          <Modal.Title id="modal-confirm-title">{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center p-1">{content}</div>
        </Modal.Body>
        <Modal.Footer>
          <Container>
            <Row className="text-center">
              <Col xs={6} md={6} className="col-btn-no">
                <Button variant="" className="btn-no" onClick={handleClose}>
                  いいえ
                </Button>
              </Col>
              <Col xs={6} md={6}>
                <Button variant="" className="btn-yes" onClick={handleOk}>
                  はい
                </Button>
              </Col>
            </Row>
          </Container>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

PopupConfirm.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string,
  showConfirm: PropTypes.bool.isRequired,
  setShowConfirm: PropTypes.func.isRequired,
  onOk: PropTypes.func.isRequired
};

PopupConfirm.defaultProps = {
  content: ""
};

export default PopupConfirm;
