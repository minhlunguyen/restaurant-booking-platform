import * as Yup from 'yup';
import constants from 'utils/constants';
import i18n from 'i18n';

export const validationLogin = Yup.object().shape({
  email: constants.VALIDATE.EMAIL,
  password: constants.VALIDATE.PASSWORD,
});

export const validationForgotPassword = Yup.object().shape({
  email: constants.VALIDATE.EMAIL,
});

export const validationResetPassword = Yup.object().shape({
  password: constants.VALIDATE.PASSWORD,
  password_confirmation: constants.VALIDATE.PASSWORD_CONFIRM,
});

export const validationSignUp = Yup.object().shape({
  email: constants.VALIDATE.EMAIL,
  password: constants.VALIDATE.PASSWORD,
  password_confirmation: constants.VALIDATE.PASSWORD_CONFIRM,
});

export const validationEditProfile = Yup.object().shape({
  firstName: constants.VALIDATE.MAX_10_CHAR_REQUIRED,
  lastName: constants.VALIDATE.MAX_10_CHAR_REQUIRED,
  gender: constants.VALIDATE.GENDER_REQUIRED,
  dayOfBirth: constants.VALIDATE.DAYOFBIRTH_REQUIRED,
  phone: constants.VALIDATE.PHONE_NUMBER_REQUIRED,
  employeeStatus: constants.VALIDATE.EMPLOYEE_STATUS,
  jobTitle: constants.VALIDATE.JOB_TITLE,
  location: constants.VALIDATE.MAX_10_CHAR_NOT_REQUIRED
});

export const validationSearch = Yup.object().shape({
  purpose: constants.VALIDATE.ARRAY_NOT_REQUIRED,
  area: constants.VALIDATE.ARRAY_NOT_REQUIRED,
  date: constants.VALIDATE.DATE_NOT_REQUIRED,
  numberOfPeople: constants.VALIDATE.NUMBER_NOT_REQUIRED
});
export const validationBooking = Yup.object().shape({
  seatType: constants.VALIDATE.STRING_REQUIRED,
  seatId: constants.VALIDATE.STRING_REQUIRED,
  visitingDate: constants.VALIDATE.DATE_REQUIRED,
  numberOfVisitors: constants.VALIDATE.NUMBER_REQUIRED
});
export const validationBookingStep2Local = Yup.object().shape({
  purpose: constants.VALIDATE.STRING_REQUIRED
});
export const validationBookingStep2Tab = Yup.object().shape({
  purpose: constants.VALIDATE.STRING_REQUIRED,
  purposeMeal: constants.VALIDATE.STRING_REQUIRED,
  nameOtherCompany: constants.VALIDATE.STRING_REQUIRED,
  otherParticipants: constants.VALIDATE.STRING_REQUIRED,
  ownParticipants: constants.VALIDATE.STRING_REQUIRED
});
export const validationBookingStep3 = Yup.object().shape({
  paymentMethod: constants.VALIDATE.STRING_REQUIRED
});
export const validationQuestionnaire = Yup.object().shape({
  recommendation: constants.VALIDATE.NUMBER_REQUIRED,
  atmosphere: constants.VALIDATE.NUMBER_REQUIRED,
  privacy: constants.VALIDATE.NUMBER_REQUIRED,
  staffManners: constants.VALIDATE.NUMBER_REQUIRED,
  staffAttentiveness: constants.VALIDATE.NUMBER_REQUIRED,
  foodQuantity: constants.VALIDATE.NUMBER_REQUIRED,
  foodLevel: constants.VALIDATE.NUMBER_REQUIRED,
  mainGuestAge: constants.VALIDATE.NUMBER_REQUIRED,
  understandingGuestLevel: constants.VALIDATE.NUMBER_REQUIRED,
  meetingFrequency: constants.VALIDATE.STRING_REQUIRED,
  rating: constants.VALIDATE.NUMBER_REQUIRED,
  feedback: constants.VALIDATE.MAX_1000_CHAR_NOT_REQUIRED
});
