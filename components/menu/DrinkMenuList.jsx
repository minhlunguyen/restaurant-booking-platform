import React from "react";
import ItemMenuRestaurant from "components/menu/ItemMenuRestaurant";

export default function DrinkMenuList(props) {
  const { drinkList } = props;
  return (
    <>
      <div id="drink" className="drink-restaurant">
        <div className="row mt-4">
          <div className="col-12 px-0 d-flex align-items-center">
            <span className="title">
              <b>ドリンク</b>
            </span>
          </div>
        </div>
        {drinkList &&
          drinkList.map((drink, i) => {
            return (
              <ItemMenuRestaurant key={i} name={drink?.drinkName} detail={drink?.category} price={drink?.drinkPrice} />
            );
          })}
      </div>
    </>
  );
}
