import axios from "axios";
import _isEmpty from "lodash/isEmpty";
import _includes from "lodash/includes";
import _get from "lodash/get";
import { API_URL } from "./config";
import helpers from "utils/helpers";
import moment from "moment-timezone";
import { EXCLUDE_API_LINKS } from "config/Common";
import Router  from "next/router";
import constants from "utils/constants";

const getAxiosInstance = async () => {
  const token = helpers.getAuthToken();
  const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
      ...(token ? { Authorization: token } : {}),
      "Accept-Language": "vn"
    }
  });

  axiosInstance.interceptors.response.use(
    (response) => {
      const arr = [200, 201];
      if (arr.indexOf(response.status) !== -1) {
        return response.data;
      }

      return Promise.reject(response);
    },
    (error) => {
      if (error.response) {
        if (constants.ERROR_CODE_LOGOUT.includes(error.response.data.error.code) && !constants.PAGE_NOT_LOGOUT.includes(Router.asPath)) {
          helpers.userLogout()
        }
        helpers.toastify(error.response.data.error.message, "error");
      }
      return Promise.reject(error.response);
    }
  );

  return axiosInstance;
};

const callRequest = async (url, method = "get", data = {}, options = {}) => {
  const API = await getAxiosInstance();
  if (!["post", "put", "patch"].includes(method)) {
    return API[method](url, options);
  }
  return API[method](url, data, options);
}

const request = async (url, method = "get", data = {}, options = {}) => {
  try {
    if (isExpiredToken() && !_includes(EXCLUDE_API_LINKS, url)) {
      const allPromise = Promise.all([
        await refreshToken(),
        await callRequest(url, method, data, options)
      ]);

      return await allPromise.then(values => {
        if (!_isEmpty(values[0])) {
          return values[1];
        }
      }).catch(error => {
        // Error handling
        error;
      });

    } else {
      return await callRequest(url, method, data, options);
    }
  } catch (error) {
    return Promise.reject(error);
  }
};

const refreshToken = async () => {
  const API = await getAxiosInstance();
  const refreshToken = helpers.getRefreshToken();
  if (!refreshToken) {
    return false;
  }
  const dataPost = {
    refreshToken: refreshToken,
    deviceId: helpers.getDeviceIdBase64()
  };

  return new Promise((resolve) => {
    API["post"]("/refresh-token", dataPost)
      .then(function (response) {
        const data = _get(response, "payload.data");
        helpers.storeAuthToken(data.token);
        resolve(data);
      })
      .catch(function (error) {
        helpers.userLogout();
        resolve(error);
      });
  });
};

const isExpiredToken = () => {
  const now = moment().unix();
  const expiredTime = helpers.getExpiredTokenTime() || 0;
  return expiredTime < now;
};

export default request;
