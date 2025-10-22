export const actionTypes = {
  GET_USAGE_INFO_LIST_REQUEST: "@EMPLOYEE/GET_USAGE_INFO_LIST_REQUEST",
  GET_USAGE_INFO_LIST_SUCCESS: "@EMPLOYEE/GET_USAGE_INFO_LIST_SUCCESS",
  GET_USAGE_INFO_LIST_FAILED: "@EMPLOYEE/GET_USAGE_INFO_LIST_FAILED",
  GET_USAGE_INFO_LIST_RESET: "@EMPLOYEE/GET_USAGE_INFO_LIST_RESET",
};

export const getUsageInfoListRequest = (payload) => {
  return { type: actionTypes.GET_USAGE_INFO_LIST_REQUEST, payload };
};

export const getUsageInfoListSuccess = (payload) => {
  return { type: actionTypes.GET_USAGE_INFO_LIST_SUCCESS, payload };
};

export const getUsageInfoListFailed = (payload) => {
  return { type: actionTypes.GET_USAGE_INFO_LIST_FAILED, payload };
};

export const getUsageInfoListReset = () => {
  return { type: actionTypes.GET_USAGE_INFO_LIST_RESET };
};
