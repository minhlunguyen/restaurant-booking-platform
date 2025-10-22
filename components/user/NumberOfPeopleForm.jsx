import React, { useEffect, useState } from "react";
import constants from "utils/constants";

NumberOfPeopleForm.defaultProps = {
  value: 1,
  name: "numberOfPeople"
};

export default function NumberOfPeopleForm(props) {
  const { name, value, onChange, numberPeopleMax, seatType = "" } = props;
  const [numberOfPeople, setNumberOfPeople] = useState(value);
  useEffect(() => {
    setNumberOfPeople(value);
  }, [value]);
  useEffect(() => {
    if (numberPeopleMax && numberOfPeople > numberPeopleMax) {
      onChange(numberPeopleMax);
      setNumberOfPeople(numberPeopleMax);
    }
  }, [numberPeopleMax, numberOfPeople, onChange]);
  return (
    <div className="box-touchspin">
      <div className="box-time">
        <div className="glyphicon-outline">
          <i
            className="glyphicon icon-20 minus cursor-pointer"
            onClick={() => {
              if (numberOfPeople > 1) {
                onChange(numberOfPeople - 1);
                setNumberOfPeople(numberOfPeople - 1);
              }
            }}
          />
        </div>
        <input type="text" className="input-numberOfPeople" name={name} value={`${numberOfPeople}名`} readOnly />
        <div className="glyphicon-outline">
          <i
            className="glyphicon icon-20 plus cursor-pointer"
            onClick={() => {
              if (numberOfPeople >= numberPeopleMax) {
                return;
              }
              onChange(numberOfPeople + 1);
              setNumberOfPeople(numberOfPeople + 1);
            }}
          />
        </div>
      </div>
      {numberPeopleMax && (
        <div className="number-max-people fo-12 w-100 text-color-777">
          <i>
            {constants.SEAT_TYPE[seatType]} max seat can choose {numberPeopleMax}
          </i>
        </div>
      )}
    </div>
  );
}
