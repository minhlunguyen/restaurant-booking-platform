import React, { useState, useEffect } from "react";
import _isEmpty from "lodash/isEmpty";
import _keys from "lodash/keys";
import _values from "lodash/values";
import _flattenDeep from "lodash/flattenDeep";
import _filter from "lodash/filter";
import _map from "lodash/map";
import _find from "lodash/find";
import _get from "lodash/find";
import { Button, Modal } from "react-bootstrap";
import PropTypes from "prop-types";
import helpers from "utils/helpers";

const NONE_CHECK = "なし";
const OTHER_OPTIONS = "そのほか";

const MultipleTabSelect = (input) => {
  const { label, icon, name, options, errors, touched, onChange, value, setOtherOption = false } = input;

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [selected, setSelected] = useState([]);
  const [textValue, setTextValue] = useState("");
  const [extras, setExtras] = useState([]);
  const [disabled, setDisable] = useState(false);
  const [otherCheck, setOtherCheck] = useState(false);
  const optionKeys = _keys(options);
  const [activeTab, setActiveTab] = useState(optionKeys[2]);
  const [optionData, setOptionData] = useState(helpers.convertSelectData(options[activeTab]));

  useEffect(() => {
    if (_isEmpty(selected)) {
      if (value.length > 0) {
        const opts = _flattenDeep(_values(options));
        const extra = _filter(value, (val) => !opts.includes(val));
        if (!_isEmpty(extra)) {
          setExtras([...extra]);
        }
        setSelected(value);
      }
    } else {
      if (_isEmpty(value)) {
        setSelected([]);
      }
    }
  }, [value, options, selected, activeTab, optionData]);

  const handleRemove = (removedItem) => {
    const listSelected = selected.filter((val, index) => index !== removedItem);
    setDataCompoment(listSelected);
  };

  const setDataCompoment = (list) => {
    setSelected([...list]);
    if (onChange) {
      const values = _map(list, (item) => {
        return {
          value: item,
          label: item
        };
      });
      onChange(values);
    }
  };

  const handleOk = () => {
    const text = textValue.trim();
    if (text.length > 0) {
      const newValues = [...extras];
      const found = _find(newValues, (item) => item === text);
      if (!found) {
        newValues.push(text);
        selected.push(text);
        setExtras(newValues);
        setDataCompoment(_filter(selected, (item) => item != NONE_CHECK));
      }
    }
    setTextValue("");
    setShow(false);
    setOtherCheck(false);
  };
  const handleCheck = (e) => {
    const val = e.target.value;
    if (val === NONE_CHECK && e.target.checked) {
      setDataCompoment([val]);
      return;
    }

    if (e.target.checked) {
      selected.push(val);
      setDataCompoment(_filter(selected, (item) => item != NONE_CHECK));
      return;
    }

    if (!e.target.checked) {
      const newValues = _filter(selected, (item) => item !== val);
      setDataCompoment([...newValues]);
    }
  };

  const handleChangeText = (e) => {
    const text = e.target.value.trim();
    setTextValue(text);
    const existsOptions = _find(options, (item) => item.value === text);
    const existsSelected = _find(selected, (item) => item === text);
    if (text.length == 0) {
      setDisable(false);
      return;
    }
    if (_isEmpty(existsOptions) && _isEmpty(existsSelected)) {
      setDisable(false);
    } else {
      setDisable(true);
    }
  };

  const handleCheckExtras = (e) => {
    const checked = e.target.checked;
    const val = e.target.value;
    if (!checked) {
      const newExtras = _filter(extras, (item) => item !== val);
      const list = _filter(selected, (item) => item !== val);
      setExtras([...newExtras]);
      setDataCompoment(list);
    } else {
      selected.push(val);
      setDataCompoment(_filter(selected, (item) => item !== NONE_CHECK));
    }
  };

  const handleOtherCheck = (e) => {
    setOtherCheck(e.target.checked);
  };

  const handleChangeTab = (item) => {
    setActiveTab(item);
    setOptionData(helpers.convertSelectData(options[item]));
  };

  const tabLine = () => {
    return (
      <div className="header-tabline">
        <ul className="tab-line">
          {optionKeys.map((item, index) => (
            <li key={index} className={activeTab === item ? "active" : ""} onClick={() => handleChangeTab(item)}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="multiple-select">
      <div className="profile-item align-items-center">
        <a className="d-flex flex-row btn-open-multiple-select cursor-pointer" href={void 0} onClick={handleShow}>
          <i className={`glyphicon icon-20 ${icon} me-2 mt-2`} />
          <span className="profile-item-title mt-15">{label}</span>
          <i className="glyphicon arrow-right ms-auto mt-2" />
        </a>
        {!_isEmpty(selected) && (
          <div className="modal-selected-content">
            {selected.map((item, i) => {
              return (
                <div className="modal-selected-item" key={i}>
                  <div className="d-flex flex-row">
                    <span className="modal-selected-item-title">{item}</span>
                    <i
                      onClick={() => handleRemove(i)}
                      className="modal-selected-item-action glyphicon icon-16 close-small m-20 cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}
            {_get(errors, name) && _get(touched, name) && <div className="input-feedback">{_get(errors, name)}</div>}
          </div>
        )}
      </div>

      <Modal
        show={show}
        onHide={handleClose}
        className={"modal modal-bottom fade modal-multi-select"}
        scrollable={true}
      >
        <Modal.Header closeButton>
          <Modal.Title id="modal-multiple-select-title">{label}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="modal-select-option">
            {tabLine()}
            <div className="select-container">
              <div className="row mx-0">
                {activeTab &&
                  optionData.map((option, i) => {
                    const checked = _filter(selected, (item) => item === option.value);
                    return (
                      <div className={`col-6 border-bottom ${i % 2 === 0 ? "border-right" : ""}`} key={i}>
                        <div className="input-group w-auto">
                          <div className="input-group-prepend w-auto mt-1">
                            <input
                              className="form-check-input input-multiple-select"
                              type="checkbox"
                              name={`multiple_checkbox_${i}`}
                              value={option.value}
                              onChange={(e) => handleCheck(e)}
                              checked={!_isEmpty(checked)}
                              id={`input-multiple-select-${i}`}
                            />
                          </div>
                          <label htmlFor={`input-multiple-select-${i}`} className="mt-3 label-multiple-select">
                            {option.label || i}
                          </label>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
            {extras &&
              extras.map((option, i) => {
                const checked = _filter(selected, (item) => item === option);
                return (
                  <div className={`input-group mb-3 ${extras.length - 1 !== i ? "border-bottom" : ""}`} key={i}>
                    <div className="input-group-prepend w-auto">
                      <input
                        className="form-check-input input-multiple-select"
                        type="checkbox"
                        name={`multiple_checkbox_${i + options.length}`}
                        value={option}
                        onChange={(e) => handleCheckExtras(e)}
                        checked={!_isEmpty(checked)}
                        id={`input-multiple-select-${i}`}
                      />
                    </div>
                    <label htmlFor={`input-multiple-select-${i}`} className="mt-2 label-multiple-select">
                      {option}
                    </label>
                  </div>
                );
              })}
            {setOtherOption && (
              <div className={`input-group mb-3`}>
                <div className="input-group-prepend w-auto">
                  <input
                    className="form-check-input input-multiple-select"
                    type="checkbox"
                    name={`multiple_checkbox_other`}
                    value={OTHER_OPTIONS}
                    onChange={(e) => handleOtherCheck(e)}
                    id={`input-multiple_checkbox_other`}
                  />
                </div>
                <label htmlFor={`input-multiple_checkbox_other`} className="mt-2 label-multiple-select">
                  {OTHER_OPTIONS}
                </label>
              </div>
            )}
            {otherCheck && (
              <div className="form-group w-auto">
                <input name="other" type="text" placeholder="それ以外のアレルギー情報" onChange={handleChangeText} />
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className="w-100">
            <Button variant="light" className="w-25 bg-white border-0" onClick={() => setDataCompoment([])}>
              クリア
            </Button>
            <Button className="w-75 btn-submit btn-submit-multiple-select" onClick={handleOk} disabled={disabled}>
              終了
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

MultipleTabSelect.propTypes = {
  onChange: PropTypes.func,
  options: PropTypes.object.isRequired,
  errors: PropTypes.object,
  touched: PropTypes.object,
  value: PropTypes.array
};

MultipleTabSelect.defaultProps = {};

export default MultipleTabSelect;
