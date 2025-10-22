import * as Yup from "yup";
import i18n from "i18n";
import { HOME_PAGE, INQUIRIES_LINK, SIGN_IN_LINK, SIGN_UP_LINK, MYPAGE_LINK, LOGOUT_LINK } from "config/AllLink";

const constants = {
  VALIDATE: {
    PASSWORD: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .required(i18n.t("validate.passwordRequired"))
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d#?!@$%^&*-]{8,}$/, i18n.t("validate.passwordRegex")),
    PASSWORD_CONFIRM: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .required(i18n.t("validate.passwordConfirmRequired"))
      .oneOf([Yup.ref("password"), null], i18n.t("validate.passwordConfirmNotMatch")),
    EMAIL: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .email(i18n.t("validate.emailRegex"))
      .required(i18n.t("validate.emailRequired")),
    MAX_10_CHAR_NOT_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(10, i18n.t("validate.max10Char")),
    MAX_30_CHAR_NOT_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(30, i18n.t("validate.max30Char")),
    MAX_10_CHAR_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(10, i18n.t("validate.max10Char"))
      .required(i18n.t("validate.required")),
    MAX_30_CHAR_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(30, i18n.t("validate.max30Char"))
      .required(i18n.t("validate.required")),
    MAX_50_CHAR_NOT_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(50, i18n.t("validate.max50Char")),
    MAX_1000_CHAR_NOT_REQUIRED: Yup.string()
        .strict(true)
        .trim(i18n.t("validate.trimmedString"))
        .max(1000, i18n.t("validate.max1000Char")),
    MAX_50_CHAR_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .max(50, i18n.t("validate.max50Char"))
      .required(i18n.t("validate.required")),
    PHONE_NUMBER_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .matches(/^(?:[0]\d{9}|[0]\d{1}[0]\d{8}|[0](\d{1}-\d{4}|\d{2}-\d{3}|\d{3}-\d{2}|\d{4}-\d{1}|\d{1}[0]-\d{4})-\d{4})$/, i18n.t("validate.phoneNotValid"))
      .required(i18n.t("validate.required")),
    STRING_REQUIRED: Yup.string()
      .strict(true)
      .trim(i18n.t("validate.trimmedString"))
      .required(i18n.t("validate.required")),
    DATE_REQUIRED: Yup.date().required(i18n.t("validate.required")),
    NUMBER_REQUIRED: Yup.number().typeError(i18n.t("validate.required")).required(i18n.t("validate.required")),
    DAYOFBIRTH_REQUIRED: Yup.date().required(i18n.t("validate.required")),
    DATE_NOT_REQUIRED: Yup.date(),
    NUMBER_NOT_REQUIRED: Yup.number(),
    GENDER_REQUIRED: Yup.number().required(i18n.t("validate.required")),
    EMPLOYEE_STATUS: Yup.string().strict(true).trim(i18n.t("validate.trimmedString")),
    JOB_TITLE: Yup.string().strict(true).trim(i18n.t("validate.trimmedString")),
    ARRAY_NOT_REQUIRED: Yup.array(),
    ARRAY_REQUIRED: Yup.array().required(i18n.t("validate.required")).min(1)
  },
  LOCAL_STORAGE_KEY: {
    userInfo: "_u",
    accessToken: "_a",
    expiredTime: "_e",
    refreshToken: "_r"
  },
  PURPOSE_TEXT:{
    expense:'経費利用',
    privacy:'プライベート利用'
  },
  PURPOSE_VALUE: {
    expense: 'expense',
    privacy: 'privacy'
  },
  DAY_OF_WEEK: ["月", "火", "水", "木", "金", "土", "日"], // Mon, Tue, Web, Thu, Fri, Sat, Sun
  DAY_OF_WEEK_VN: ["CN","T2", "T3", "T4", "T5", "T6", "T7"], // Sun, Mon, Tue, Wed, Thu, Fri, Sat
  MOMENT_FORMAT: {
    YEAR_MONTH_DATE_HOUR_SECOND: "YYYY/MM/DD HH:mm:ss",
    YEAR_MONTH_DATE_HOUR_MINUTES: "YYYY/MM/DD HH:mm",
    YEAR_MONTH_DATE: "YYYY/MM/DD",
    YEAR_MONTH_DATE_DASH: "YYYY-MM-DD",
    YEAR_MONTH_DATE_HOUR_VN: "DD/MM/YYYY HH:mm",
    YEAR_MONTH_DATE_VN: "DD/MM/YYYY",
    MONTH_DAY_VN: "DD/MM",
    MONTH_DAY_SLASH: "M/DD",
    MONTH_DAY_SLASH_VN: "D/M",
    HOUR_MINUTE: "HH:mm",
    SHORT_DAY: "MM/DD",
    MONTH_YEAR_VN: "MM/YYYY",
    YEAR_MONTH_DATE_DASH_TIME: "YYYY-MM-DD HH:mm:ss"
  },
  PAGE_NOT_NAVBAR: [
    "/",
    "/signin",
    "/signup",
    "/signup/success",
    "/signup/customer-information",
    "/forgot-password",
    "/forgot-password-confirm",
    "/inquiries",
    "/reset-password",
    "/logout",
    "/order/[id]",
    "/order/confirm/success",
    "/my-page",
    "/my-page/account",
    "/my-page/edit-account",
    "/my-page/edit-address",
    "/verify-otp",
    "/my-page/orders",
    "/my-page/payment-methods",
    "/my-page/payment-methods/add"
  ],
  PAGE_FOOTER: ["/"],
  GENDER_OPTION: {
    0: "Nam",
    1: "Nữ",
    2: "Khác"
  },
  QUESTIONNAIRE_AGE_OPTION: {
    20: "20-29 tuổi",
    30: "30-39 tuổi",
    40: "40-49 tuổi",
    50: "50-59 tuổi",
    60: "60+ tuổi"
  },
  QUESTIONNAIRE_MEETINGFREQUENCY_OPTION: {
    1: "Lần đầu gặp",
    2: "Gặp trong công việc",
    3: "Gặp riêng tư",
    4: "Gặp cả công việc và riêng tư"
  },
  EMPLOYEE_STATUS: {
    regular: "Nhân viên chính thức",
    temporary: "Nhân viên tạm thời/Part-time",
    contract: "Nhân viên hợp đồng/Tư vấn"
  },
  EMPLOYEE_JOBTITLE: {
    member: "Nhân viên",
    executive: "Ban lãnh đạo",
    manager: "Quản lý"
  },
  RESTAURANT_PURPOSE: ["Thương lượng", "Giao lưu", "Ký hợp đồng", "Tuyển dụng", "Khác"],
  TIME_OTP_EXPIRED: 120,
  AREA: {
    "Quận 1": ["Bến Nghé", "Tân Định", "Đa Kao", "Cầu Kho", "Cô Giang", "Cầu Ông Lãnh", "Phạm Ngũ Lão", "Bến Thành", "Nguyễn Thái Bình"],
    "Quận 3": ["Võ Thị Sáu", "Lê Văn Sỹ", "Nguyễn Thị Minh Khai", "Cách Mạng Tháng 8", "Lý Tự Trọng", "Nguyễn Đình Chiểu"],
    "Quận 7": [
      "Phú Mỹ Hưng",
      "Tân Phong",
      "Tân Phú",
      "Tân Quy",
      "Tân Thuận Đông",
      "Tân Thuận Tây",
      "Bình Thuận",
      "Tân Hưng",
      "Tân Kiểng",
      "Tân Phong",
      "Tân Quy",
      "Tân Thuận"
    ],
    "Quận 2": ["Thủ Thiêm", "An Phú", "Bình An", "Bình Khánh"],
    "Quận Bình Thạnh": ["Bình Lợi", "Bình Quới", "Bình Thạnh", "Đa Kao", "Phú Nhuận", "Tân Bình", "Tân Phú"]
  },
  RESTAURANT_SEARCH_CONDITIONS: ["Xếp hạng thông thường", "Xếp hạng doanh thu", "Xếp hạng đánh giá"],
  PAYMENT_METHOD: {
    local: "Thanh toán tại chỗ",
    tab: "Thanh toán sau"
  },
  PAYMENT_METHOD_VALUE: {
    local: "local",
    tab: "tab"
  },
  RESERVATION_STATUS: {
    Reserved: "Đã đặt",
    Arrived: "Đã đến",
    Canceled: "Đã hủy"
  },

  RESERVATION_STATUS_KEYWORD: {
    Reserved: "Reserved",
    Arrived: "Arrived",
    Canceled: "Canceled"
  },
  RESERVATION_STATUS_VALUE: {
    Reserved: "reserved",
    Arrived: "arrived",
    Canceled: "canceled"
  },
  SEAT_TYPE: {
    Private: 'Phòng riêng',
    Table: 'Bàn',
    Counter: 'Quầy bar'
  },
  SEAT_TYPE_POSITION: {
    All: 0,
    Private: 1,
    Table: 2,
    Counter: 3
  },
  RESTAURANT_CHECK_POINT: {
    roomType: ['Phòng riêng', 'Phòng kiểu Nhật', 'Phòng kiểu Tây', 'Quầy bar'],
    tableType: ['Bàn chữ L', 'Đối diện', 'Sofa'],
    smokeSpace: ['Có khu vực hút thuốc', 'Không có khu vực hút thuốc'],
    gift: ['Có quà tặng', 'Không có quà tặng'],
    taxi: ['Có thể gọi taxi', 'Không thể gọi taxi']
  },
  REMOVE_CHECK_POINT_NEGATIVE: ['Không có khu vực hút thuốc', 'Không có quà tặng', 'Không thể gọi taxi', 'Không thanh toán hóa đơn'],
  CHECK_POINT_FOR_SMOKING: ['Có khu vực hút thuốc', 'Không có khu vực hút thuốc'],

  PAGINATION_DEFAULT: {
    RESERVATION: {
      LIMIT: 6,
      PAGE: 1
    },
    FAVOURITE: {
      LIMIT: 10,
      PAGE: 1
    }
  },
  PRICE_PERCENT_DISCOUNT: 0.3, //discount 30%
  PRICE_PERCENT_VAT : 1.1, //10%
  BOOKING_EXPIRED_TIME : 7200, //2H
  BOOKING_DEFAULT_TIME : "19:00", //1H
  AREA_TOP_FILTER_NAME: ["Quận 1", "Quận 3", "Quận 7", "Quận 2", "Quận Bình Thạnh", "Quận 4", "Quận 5", "Quận 6"],
  AREA_TOP_FILTER_VALUE: [
    ['Bến Nghé', 'Tân Định', 'Đa Kao', 'Cầu Kho', 'Cô Giang', 'Cầu Ông Lãnh', 'Phạm Ngũ Lão', 'Bến Thành', 'Nguyễn Thái Bình'],
    ['Võ Thị Sáu', 'Lê Văn Sỹ', 'Nguyễn Thị Minh Khai', 'Cách Mạng Tháng 8', 'Lý Tự Trọng', 'Nguyễn Đình Chiểu'],
    ['Phú Mỹ Hưng', 'Tân Phong', 'Tân Phú', 'Tân Quy', 'Tân Thuận Đông', 'Tân Thuận Tây', 'Bình Thuận', 'Tân Hưng', 'Tân Kiểng', 'Tân Phong', 'Tân Quy', 'Tân Thuận'],
    ['Thủ Thiêm', 'An Phú', 'Bình An', 'Bình Khánh'],
    ['Bình Lợi', 'Bình Quới', 'Bình Thạnh', 'Đa Kao', 'Phú Nhuận', 'Tân Bình', 'Tân Phú'],
    ['Quận 4'],
    ['Quận 5'],
    ['Quận 6']
  ],
  RESTAURANT_OFFDAY : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  PAGE_NOT_LOGOUT: ["/signin/"],
  ERROR_CODE_LOGOUT: ['E_UNAUTHORIZED', 'E_TOKEN_INVALID', 'E_UNAUTH_EXPIRED_TOKEN'],
  VISITING_TIME_DEFAULT_SECOND: 68400, //19:00
  SLIDER_TOP_IMG: ['/images/slider-top-1.jpg'],
  BRAND_NAME: 'Restaurant Booking Platform',
  BRAND_EMAIL: 'support@example.com',
  REFERENCE_PAGE: {
    search: 'search',
    search_by_area: 'search_by_area',
    restaurant_list: 'restaurant_list',
    Reserved:'under_reservation',
    Arrived:'visited',
    Canceled:'cancel',
    favorite:'favorite',
    home_page:'home_page',
    restaurant_profile:'restaurant_profile',
    booking_step4: 'booking_step4',
  },
  EVENT_GA_NAME: {
    login: 'login',
    logout: 'logout',
    complete_profile: 'complete_profile',
    view_restaurant_list: 'view_restaurant_list',
    view_restaurant: 'view_restaurant',
    view_menu: 'view_menu',
    start_booking: 'start_booking',
    booking_step1: 'booking_step1',
    booking_step2: 'booking_step2',
    booking_step3: 'booking_step3',
    complete_booking: 'complete_booking',
    cancel_booking: 'cancel_booking',
    pageview: 'pageview'
  }
};
export default constants;
