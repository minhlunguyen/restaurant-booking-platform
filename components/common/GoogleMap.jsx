import React from "react";
import PropTypes from "prop-types";
import { Map, GoogleApiWrapper, Marker } from "google-maps-react";
import { LATITUDE_DEFAULT, LONGITUDE_DEFAULT } from "config/Common";

GoogleMap.propTypes = {
  google: PropTypes.object.isRequired,
  latitude: PropTypes.number,
  longitude: PropTypes.number,
  onChange: PropTypes.func,
  width: PropTypes.string,
  height: PropTypes.string,
  draggable: PropTypes.bool
};
GoogleMap.defaultProps = {
  onChange: null,
  latitude: LATITUDE_DEFAULT,
  longitude: LONGITUDE_DEFAULT,
  width: "100%",
  height: "343px",
  draggable: false
};

function GoogleMap(props) {
  const { latitude, longitude, onChange, width, height, draggable } = props;

  const style = {
    width: width,
    height: height
  };

  const onDragend = (props, map) => {
    const { position } = map;
    if (onChange) {
      onChange({
        lat: position.lat(),
        lng: position.lng()
      });
    }
  };
  return (
    <div style={style} className="google-map">
      <Map
        google={props.google}
        style={style}
        initialCenter={{
          lat: latitude,
          lng: longitude
        }}
        center={{
          lat: latitude,
          lng: longitude
        }}
        fullscreenControl={false}
        zoom={18}
      >
        <Marker draggable={draggable} onDragend={onDragend} position={{ lat: latitude, lng: longitude }} />
      </Map>
    </div>
  );
}

export default GoogleApiWrapper({
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAP_RENDER_API_KEY
})(GoogleMap);
