import { toast } from "react-toastify";
import constants from "./constants";
import Router from "next/router";
import moment from "moment-timezone";
import i18n from "i18n";
import { SIGN_IN_LINK, MYPAGE_RESERVATION_DETAIL_LINK } from "config/AllLink";
import { EXCLUDE_PAGE_LINKS } from "config/Common";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _intersectionWith from "lodash/intersectionWith";
import _isEqual from "lodash/isEqual";
import _assign from "lodash/assign";
import _forEach from "lodash/forEach";
import _keys from "lodash/keys";
import _isNil from "lodash/isNil";
import _merge from "lodash/merge";
import _values from "lodash/values";
import _chunk from "lodash/chunk";
import _find from "lodash/find";
import _join from "lodash/join";
import _isArray from "lodash/isArray";
import _indexOf from "lodash/indexOf";
import _remove from "lodash/remove";
import _clone from "lodash/clone";

const MD5 = (d) => {
  var r = M(V(Y(X(d), 8 * d.length)));
  return r.toLowerCase();
};

function M(d) {
  for (var _, m = "0123456789ABCDEF", f = "", r = 0; r < d.length; r++)
    (_ = d.charCodeAt(r)), (f += m.charAt((_ >>> 4) & 15) + m.charAt(15 & _));
  return f;
}

function X(d) {
  for (var _ = Array(d.length >> 2), m = 0; m < _.length; m++) _[m] = 0;
  for (m = 0; m < 8 * d.length; m += 8) _[m >> 5] |= (255 & d.charCodeAt(m / 8)) << m % 32;
  return _;
}

function V(d) {
  for (var _ = "", m = 0; m < 32 * d.length; m += 8) _ += String.fromCharCode((d[m >> 5] >>> m % 32) & 255);
  return _;
}

function Y(d, _) {
  (d[_ >> 5] |= 128 << _ % 32), (d[14 + (((_ + 64) >>> 9) << 4)] = _);
  for (var m = 1732584193, f = -271733879, r = -1732584194, i = 271733878, n = 0; n < d.length; n += 16) {
    var h = m,
      t = f,
      g = r,
      e = i;
    (f = md5_ii(
      (f = md5_ii(
        (f = md5_ii(
          (f = md5_ii(
            (f = md5_hh(
              (f = md5_hh(
                (f = md5_hh(
                  (f = md5_hh(
                    (f = md5_gg(
                      (f = md5_gg(
                        (f = md5_gg(
                          (f = md5_gg(
                            (f = md5_ff(
                              (f = md5_ff(
                                (f = md5_ff(
                                  (f = md5_ff(
                                    f,
                                    (r = md5_ff(
                                      r,
                                      (i = md5_ff(
                                        i,
                                        (m = md5_ff(m, f, r, i, d[n + 0], 7, -680876936)),
                                        f,
                                        r,
                                        d[n + 1],
                                        12,
                                        -389564586
                                      )),
                                      m,
                                      f,
                                      d[n + 2],
                                      17,
                                      606105819
                                    )),
                                    i,
                                    m,
                                    d[n + 3],
                                    22,
                                    -1044525330
                                  )),
                                  (r = md5_ff(
                                    r,
                                    (i = md5_ff(
                                      i,
                                      (m = md5_ff(m, f, r, i, d[n + 4], 7, -176418897)),
                                      f,
                                      r,
                                      d[n + 5],
                                      12,
                                      1200080426
                                    )),
                                    m,
                                    f,
                                    d[n + 6],
                                    17,
                                    -1473231341
                                  )),
                                  i,
                                  m,
                                  d[n + 7],
                                  22,
                                  -45705983
                                )),
                                (r = md5_ff(
                                  r,
                                  (i = md5_ff(
                                    i,
                                    (m = md5_ff(m, f, r, i, d[n + 8], 7, 1770035416)),
                                    f,
                                    r,
                                    d[n + 9],
                                    12,
                                    -1958414417
                                  )),
                                  m,
                                  f,
                                  d[n + 10],
                                  17,
                                  -42063
                                )),
                                i,
                                m,
                                d[n + 11],
                                22,
                                -1990404162
                              )),
                              (r = md5_ff(
                                r,
                                (i = md5_ff(
                                  i,
                                  (m = md5_ff(m, f, r, i, d[n + 12], 7, 1804603682)),
                                  f,
                                  r,
                                  d[n + 13],
                                  12,
                                  -40341101
                                )),
                                m,
                                f,
                                d[n + 14],
                                17,
                                -1502002290
                              )),
                              i,
                              m,
                              d[n + 15],
                              22,
                              1236535329
                            )),
                            (r = md5_gg(
                              r,
                              (i = md5_gg(
                                i,
                                (m = md5_gg(m, f, r, i, d[n + 1], 5, -165796510)),
                                f,
                                r,
                                d[n + 6],
                                9,
                                -1069501632
                              )),
                              m,
                              f,
                              d[n + 11],
                              14,
                              643717713
                            )),
                            i,
                            m,
                            d[n + 0],
                            20,
                            -373897302
                          )),
                          (r = md5_gg(
                            r,
                            (i = md5_gg(
                              i,
                              (m = md5_gg(m, f, r, i, d[n + 5], 5, -701558691)),
                              f,
                              r,
                              d[n + 10],
                              9,
                              38016083
                            )),
                            m,
                            f,
                            d[n + 15],
                            14,
                            -660478335
                          )),
                          i,
                          m,
                          d[n + 4],
                          20,
                          -405537848
                        )),
                        (r = md5_gg(
                          r,
                          (i = md5_gg(
                            i,
                            (m = md5_gg(m, f, r, i, d[n + 9], 5, 568446438)),
                            f,
                            r,
                            d[n + 14],
                            9,
                            -1019803690
                          )),
                          m,
                          f,
                          d[n + 3],
                          14,
                          -187363961
                        )),
                        i,
                        m,
                        d[n + 8],
                        20,
                        1163531501
                      )),
                      (r = md5_gg(
                        r,
                        (i = md5_gg(
                          i,
                          (m = md5_gg(m, f, r, i, d[n + 13], 5, -1444681467)),
                          f,
                          r,
                          d[n + 2],
                          9,
                          -51403784
                        )),
                        m,
                        f,
                        d[n + 7],
                        14,
                        1735328473
                      )),
                      i,
                      m,
                      d[n + 12],
                      20,
                      -1926607734
                    )),
                    (r = md5_hh(
                      r,
                      (i = md5_hh(i, (m = md5_hh(m, f, r, i, d[n + 5], 4, -378558)), f, r, d[n + 8], 11, -2022574463)),
                      m,
                      f,
                      d[n + 11],
                      16,
                      1839030562
                    )),
                    i,
                    m,
                    d[n + 14],
                    23,
                    -35309556
                  )),
                  (r = md5_hh(
                    r,
                    (i = md5_hh(i, (m = md5_hh(m, f, r, i, d[n + 1], 4, -1530992060)), f, r, d[n + 4], 11, 1272893353)),
                    m,
                    f,
                    d[n + 7],
                    16,
                    -155497632
                  )),
                  i,
                  m,
                  d[n + 10],
                  23,
                  -1094730640
                )),
                (r = md5_hh(
                  r,
                  (i = md5_hh(i, (m = md5_hh(m, f, r, i, d[n + 13], 4, 681279174)), f, r, d[n + 0], 11, -358537222)),
                  m,
                  f,
                  d[n + 3],
                  16,
                  -722521979
                )),
                i,
                m,
                d[n + 6],
                23,
                76029189
              )),
              (r = md5_hh(
                r,
                (i = md5_hh(i, (m = md5_hh(m, f, r, i, d[n + 9], 4, -640364487)), f, r, d[n + 12], 11, -421815835)),
                m,
                f,
                d[n + 15],
                16,
                530742520
              )),
              i,
              m,
              d[n + 2],
              23,
              -995338651
            )),
            (r = md5_ii(
              r,
              (i = md5_ii(i, (m = md5_ii(m, f, r, i, d[n + 0], 6, -198630844)), f, r, d[n + 7], 10, 1126891415)),
              m,
              f,
              d[n + 14],
              15,
              -1416354905
            )),
            i,
            m,
            d[n + 5],
            21,
            -57434055
          )),
          (r = md5_ii(
            r,
            (i = md5_ii(i, (m = md5_ii(m, f, r, i, d[n + 12], 6, 1700485571)), f, r, d[n + 3], 10, -1894986606)),
            m,
            f,
            d[n + 10],
            15,
            -1051523
          )),
          i,
          m,
          d[n + 1],
          21,
          -2054922799
        )),
        (r = md5_ii(
          r,
          (i = md5_ii(i, (m = md5_ii(m, f, r, i, d[n + 8], 6, 1873313359)), f, r, d[n + 15], 10, -30611744)),
          m,
          f,
          d[n + 6],
          15,
          -1560198380
        )),
        i,
        m,
        d[n + 13],
        21,
        1309151649
      )),
      (r = md5_ii(
        r,
        (i = md5_ii(i, (m = md5_ii(m, f, r, i, d[n + 4], 6, -145523070)), f, r, d[n + 11], 10, -1120210379)),
        m,
        f,
        d[n + 2],
        15,
        718787259
      )),
      i,
      m,
      d[n + 9],
      21,
      -343485551
    )),
      (m = safe_add(m, h)),
      (f = safe_add(f, t)),
      (r = safe_add(r, g)),
      (i = safe_add(i, e));
  }
  return Array(m, f, r, i);
}

function md5_cmn(d, _, m, f, r, i) {
  return safe_add(bit_rol(safe_add(safe_add(_, d), safe_add(f, i)), r), m);
}

function md5_ff(d, _, m, f, r, i, n) {
  return md5_cmn((_ & m) | (~_ & f), d, _, r, i, n);
}

function md5_gg(d, _, m, f, r, i, n) {
  return md5_cmn((_ & f) | (m & ~f), d, _, r, i, n);
}

function md5_hh(d, _, m, f, r, i, n) {
  return md5_cmn(_ ^ m ^ f, d, _, r, i, n);
}

function md5_ii(d, _, m, f, r, i, n) {
  return md5_cmn(m ^ (_ | ~f), d, _, r, i, n);
}

function safe_add(d, _) {
  var m = (65535 & d) + (65535 & _);
  return (((d >> 16) + (_ >> 16) + (m >> 16)) << 16) | (65535 & m);
}

function bit_rol(d, _) {
  return (d << _) | (d >>> (32 - _));
}

const Helper = {
  deepCloneObject: (input) => {
    return JSON.parse(JSON.stringify(input));
  },
  toastify: (message, type) => {
    type ? toast[type](message) : toast(message);
  },
  getDeviceIdBase64: () => {
    return MD5(navigator.userAgent + process.env.NEXT_PUBLIC_APP_URL);
  },
  storeAuthToken: (token, refreshToken) => {
    const time = moment();
    const lifeTime = process.env.NEXT_PUBLIC_ACCESS_TOKEN_LIFETIME || 3600;
    time.add(lifeTime, "seconds");
    localStorage.setItem(constants.LOCAL_STORAGE_KEY.expiredTime, time.unix());
    if (refreshToken) {
      localStorage.setItem(constants.LOCAL_STORAGE_KEY.refreshToken, refreshToken);
    }
    return localStorage.setItem(constants.LOCAL_STORAGE_KEY.accessToken, token);
  },
  getExpiredTokenTime: () => {
    return localStorage.getItem(constants.LOCAL_STORAGE_KEY.expiredTime);
  },
  getAuthToken: () => {
    return localStorage.getItem(constants.LOCAL_STORAGE_KEY.accessToken);
  },
  getRefreshToken: () => {
    return localStorage.getItem(constants.LOCAL_STORAGE_KEY.refreshToken);
  },
  storeUserLogged: (data) => {
    return localStorage.setItem(constants.LOCAL_STORAGE_KEY.userInfo, JSON.stringify(data));
  },
  getUserLogged: () => {
    return JSON.parse(localStorage.getItem(constants.LOCAL_STORAGE_KEY.userInfo));
  },
  removeUserLogged: () => {
    localStorage.removeItem(constants.LOCAL_STORAGE_KEY.userInfo);
  },
  clearAllLocalStorage: () => {
    return localStorage.clear();
  },
  checkIsLogged: () => {
    const userLogged = Helper.getUserLogged();
    if (userLogged) {
      Router.push("/").then((r) => Helper.toastify(i18n.t("message.userLoginSuccess"), "success"));
    }
  },
  dayOfWeek: (day) => {
    const dayOfWeekConst = constants.DAY_OF_WEEK;
    const date = moment(day);
    const startDay = date.subtract(3, "days").format("YYYY/MM/DD");
    const dayInWeek = moment(startDay).isoWeekday() - 1;
    const dayChoose = moment(day).format("DD");
    let dayIncrease = 0;
    let dayOfWeek = [];
    dayOfWeekConst.forEach(() => {
      let numberDay = (dayInWeek + dayIncrease) % 7;
      let dateIncrease = moment(startDay, "YYYY/MM/DD").add(dayIncrease, "days").format("DD");
      dayOfWeek[dayOfWeekConst[numberDay]] = [];
      dayOfWeek[dayOfWeekConst[numberDay]]["day"] = dateIncrease;
      dayOfWeek[dayOfWeekConst[numberDay]]["choose"] = dayChoose == dateIncrease ? true : false;
      dayOfWeek[dayOfWeekConst[numberDay]]["dayInWeek"] = numberDay;
      dayIncrease += 1;
    });
    return dayOfWeek;
  },
  convertUTCZeroToVN: (dateTime, format = constants.MOMENT_FORMAT.YEAR_MONTH_DATE_HOUR_SECOND) => { // eslint-disable-line
    return moment(dateTime).utc().add(9, "hours").format(format);
  },
  convertToUTCZero: (dateTime, format = 'YYYY-MM-DD HH:mm:ss') => {
    const dateTimeUTC = new Date(dateTime).toISOString();
    return moment.utc(dateTimeUTC).format(format);
  },
  userLogout: () => {
    Helper.clearAllLocalStorage();
    window.location.href = SIGN_IN_LINK;
  },
  getFullAddress: (spaceInfo) => {
    return spaceInfo?.zipCode + ", " + spaceInfo?.address + ", " + spaceInfo?.building + ", " + spaceInfo?.prefecture;
  },
  getFullUserAddress: (customerInfo) => {
    let address = "";
    address += customerInfo.zipCode ? customerInfo.zipCode + ", " : "";
    address += customerInfo.prefecture ? customerInfo.prefecture + ", " : "";
    address += customerInfo.city ? customerInfo.city + ", " : "";
    address += customerInfo.street ? customerInfo.street + ", " : "";
    address += customerInfo.building ? customerInfo.building : "";
    return address;
  },
  numberPriceFormat: (number = 0, fixed = 0) => {
    return Number(number).toFixed(fixed);
  },
  parseDatetimeData: (dateTime, format = constants.MOMENT_FORMAT.YEAR_MONTH_DATE) => {
    return moment(dateTime).format(format);
  },
  convertSelectData: (results) => {
    const data = [];
    results.map((val) => {
      data.push({ value: val, label: val });
    });
    return data;
  },
  getPaymentMethodIcon: (brand) => {
    switch (brand) {
      case "American Express":
        return "amex";
      case "Visa":
        return "visa";
      case "MasterCard":
        return "mastercard";
      case "JCB":
        return "jcb";
      case "Diners Club":
        return "dinersclub";
      default:
        return;
    }
  },
  getLinkOrderDetail: (id) => {
    return `${process.env.NEXT_PUBLIC_APP_URL}${MYPAGE_RESERVATION_DETAIL_LINK}/?id=${id}`;
  },
  getLinkCallback: (url, callbackUrl) => {
    return `${url + (callbackUrl ? "/?callbackUrl=" + callbackUrl : "")}`;
  },
  redirectCallback: (url, timeout = 2500) => {
    setTimeout(() => {
      if (url) {
        window.location.href = url;
      }
    }, timeout);
  },
  getFullLink: (url = "") => {
    return `${process.env.NEXT_PUBLIC_APP_URL}${url}`;
  },
  getLinkOrderCallback: (url = "") => {
    return `&orderCallback=${url}`;
  },
  parseDayOfWeek: (dateTime) => {
    return constants.DAY_OF_WEEK_VN[moment(dateTime).format("d")];
  },
  checkDiffDaysWithCurrent: (dateCompare) => {
    return moment().diff(moment(dateCompare), "days");
  },
  formatVistingDate: (entity, showDay = true, showTime = true, showNumber = true, isShortDay = false) => {
    if (isShortDay) {
      return `${Helper.parseDatetimeData(
        entity.visitingDate,
        constants.MOMENT_FORMAT.SHORT_DAY
      )} (${Helper.parseDayOfWeek(entity.visitingDate)})`;
    }

    if (showDay && showTime && showNumber) {
      return `${Helper.parseDatetimeData(
        entity.visitingDate,
        constants.MOMENT_FORMAT.MONTH_DAY_VN
      )} (${Helper.parseDayOfWeek(entity.visitingDate)}) ${entity.visitingTime} • ${entity.numberOfVisitors}名`;
    } else if (showDay) {
      return `${Helper.parseDatetimeData(
        entity.visitingDate,
        constants.MOMENT_FORMAT.MONTH_DAY_VN
      )} (${Helper.parseDayOfWeek(entity.visitingDate)})`;
    } else if (showTime) {
      return entity.visitingTime;
    }
  },
  displayOrderStatus: (status) => {
    return constants.RESERVATION_STATUS[status];
  },
  getFullName: (employeeInfo) => {
    return `${employeeInfo.firstName} ${employeeInfo.lastName}`;
  },
  getCheckPointRoomType: (checkPoint) => {
    const compareWith = constants.RESTAURANT_CHECK_POINT.roomType;
    const results = _intersectionWith(checkPoint, compareWith, _isEqual);
    if (!_isEmpty(results)) {
      return results;
    }
    return "-";
  },
  getCheckPointTableType: (checkPoint) => {
    const compareWith = constants.RESTAURANT_CHECK_POINT.tableType;
    const results = _intersectionWith(checkPoint, compareWith, _isEqual);
    if (!_isEmpty(results)) {
      return results;
    }
    return "-";
  },
  getCheckPointSmokeSpace: (checkPoint) => {
    const compareWith = constants.RESTAURANT_CHECK_POINT.smokeSpace;
    const results = _intersectionWith(checkPoint, compareWith, _isEqual);
    if (!_isEmpty(results)) {
      return results;
    }
    return "-";
  },
  getCheckPointGift: (checkPoint) => {
    const compareWith = constants.RESTAURANT_CHECK_POINT.gift;
    const results = _intersectionWith(checkPoint, compareWith, _isEqual);
    if (!_isEmpty(results)) {
      return results;
    }
    return "-";
  },
  getCheckPointTaxi: (checkPoint) => {
    const compareWith = constants.RESTAURANT_CHECK_POINT.taxi;
    const results = _intersectionWith(checkPoint, compareWith, _isEqual);
    if (!_isEmpty(results)) {
      return results;
    }
    return "-";
  },
  formatCurrencyVND: (value) => {
    const currencyVND = new Intl.NumberFormat("vi-VN");
    return currencyVND.format(value);
  },
  priceAfterDiscount: (value) => {
    return Math.floor(value * (1 - constants.PRICE_PERCENT_DISCOUNT));
  },
  priceAfterDiscountVND: (value) => {
    return Helper.formatCurrencyVND(Helper.priceAfterDiscount(value));
  },
  convertSecondToHourMinute: (value) => {
    return moment().startOf("day").seconds(value).format(constants.MOMENT_FORMAT.HOUR_MINUTE);
  },
  convertHourMinuteToSecond: (value) => {
    return moment.duration(value).asSeconds();
  },
  formatRecommendDate: (values) => {
    const objectData = [];
    _forEach(values, (row) => {
      const dateTime = _keys(row)[0];
      const value = row[dateTime]?.available;
      const dateTimeFormat = moment(dateTime).format(constants.MOMENT_FORMAT.MONTH_DAY_SLASH);
      objectData.push({ [dateTimeFormat]: value });
    });

    return objectData.reduce(function (result, current) {
      return _assign(result, current);
    }, {});
  },
  checkDayAvailable: (day, offDay) => {
    if (offDay?.length > 6) {
      return false;
    }
    let dayVisiting = day;
    if (offDay?.includes(constants.RESTAURANT_OFFDAY[moment(dayVisiting).isoWeekday() - 1])) {
      dayVisiting = moment(dayVisiting).add(1, "days").format(constants.MOMENT_FORMAT.YEAR_MONTH_DATE);
      return Helper.checkDayAvailable(dayVisiting, offDay);
    }
    return dayVisiting;
  },
  createCalendarDay: (totalDay = 28, dayInRow = 7, offDay = []) => {
    let currentDate = moment();
    let weekStart = currentDate.clone().weekday(1);// first day of week
    const calendarDayData = [];
    const year = moment().year();
    let dayInRowList = {};

    for (let i = 0; i < totalDay; i++) {
      const day = weekStart.clone().add(i, 'days').format(constants.MOMENT_FORMAT.MONTH_DAY_SLASH)
      dayInRowList[day] = offDay?.includes(constants.RESTAURANT_OFFDAY[moment(year + '/' + day).isoWeekday() - 1]) ? false : true;
      if ((i + 1) % dayInRow === 0) {
        calendarDayData.push(dayInRowList)
        dayInRowList = {};
      }
    }
    return calendarDayData;
  },
  parseAvailableRecommendDate: (calendar) => {
    const calendarRecommend = [];
    calendar = _chunk(calendar, 7);
    _forEach(calendar, function (group) {
      let weekItem = {};
      for (let i = 0; i < group.length; i++) {
        const item = group[i];
        const formatDate = moment(Object.keys(item)[0]).format('MM/DD')
        weekItem[formatDate] = _values(item)[0]['available'];
      }
      calendarRecommend.push(weekItem);
    });
    return calendarRecommend;
  },
  checkDateBooked: (date, rangeDate) => {
    if (_isEmpty(rangeDate)) return true;

    const findDate = _find(rangeDate, moment(date).format('YYYY-MM-DD 00:00:00'));
    if (_isEmpty(findDate)) return true;
    return !_values(findDate)[0]['available'];
  },
  rangDateInMonth: (date) => {
    if (_isNil(date)) date = moment().format('YYYY-MM-DD');
    date = moment(date);
    return { startDate: date.startOf('month').format('YYYY-MM-DD'), endDate: date.endOf('month').format('YYYY-MM-DD') }
  },
  isFinishedProfile: () => {
    const userInfo = Helper.getUserLogged();
    if (!_isNil(userInfo.firstName) && !_isNil(userInfo.lastName)) {
      return true;
    }
    return false;
  },
  urlExists: (asPath) => {
    let isCheck = false;
    _forEach(EXCLUDE_PAGE_LINKS, function (value) {
      const regex = new RegExp(value);
      if (regex.test(asPath)) {
        isCheck = true;
      }
    });
    return isCheck;
  },
  parseBudget: (restaurantInfo) => {
    let dayBudget = [];
    let nightBudget = [];
    if (!_isEmpty(restaurantInfo)) {
      if (!_isNil(restaurantInfo.dayBudgetMin) && restaurantInfo.dayBudgetMin) {
        dayBudget.push(`${restaurantInfo.dayBudgetMin} 円`);
      }
      if (!_isNil(restaurantInfo.dayBudgetMax) && restaurantInfo.dayBudgetMax) {
        dayBudget.push(`${restaurantInfo.dayBudgetMax} 円`);
      }
      if (!_isNil(restaurantInfo.nightBudgetMin) && restaurantInfo.nightBudgetMin) {
        nightBudget.push(`${restaurantInfo.nightBudgetMin} 円`);
      }
      if (!_isNil(restaurantInfo.nightBudgetMax) && restaurantInfo.nightBudgetMax) {
        nightBudget.push(`${restaurantInfo.nightBudgetMax} 円`);
      }
    }
    return {
      dayBudget: _join(dayBudget, ' ~ '),
      nightBudget: _join(nightBudget, ' ~ ')
    }
  },
  removeCheckPointNegative: (checkPoint) => {
    if (!_isNil(checkPoint) && !_isEmpty(checkPoint)) {
      let newCheckPoint = _clone(checkPoint);
      if (!_isArray(newCheckPoint)) newCheckPoint = [newCheckPoint];
      return _remove(newCheckPoint, function (item) {
        return _indexOf(constants.REMOVE_CHECK_POINT_NEGATIVE, item) < 0;
      });
    }
    return checkPoint;
  },
  getOnlyCheckPointSmoking: (checkPoint) => {
    if (!_isNil(checkPoint) && !_isEmpty(checkPoint)) {
      let newCheckPoint = _clone(checkPoint);
      if (!_isArray(newCheckPoint)) newCheckPoint = [newCheckPoint];
      return _remove(newCheckPoint, function (item) {
        return _indexOf(constants.CHECK_POINT_FOR_SMOKING, item) >= 0;
      });
    }
    return checkPoint;
  },
   pageViewGA: (url) => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', process.env.NEXT_PUBLIC_GOOGLE_GA_ID, {
        page_path: url,
      })}
    return true;
  },
  eventCustomDataGA: (action, url,paramsSet) => {
    if (typeof window.dataLayer !== 'undefined') {
      if (paramsSet) {
        window.gtag('set', paramsSet)
      }
      window.dataLayer.push({
        event: action,
        page: url
      });
    }
    return true;
  },
  eventGA: ({action, paramsSet, params = {}}) => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('set', paramsSet)
      window.gtag('event', action, params)
    }
    return true;
  },
  setGA: (params) => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('set', params)
    }
    return true;
  },
  configGA: (params) => {
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config',process.env.NEXT_PUBLIC_GOOGLE_GA_ID, params)
    }
    return true;
  }
};

export default Helper;
