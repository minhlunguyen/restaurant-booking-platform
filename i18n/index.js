import i18n from "i18n-js";
import vn from "./vn";

i18n.defaultLocale = "vn";
i18n.locale = "vn";
i18n.fallbacks = true;
i18n.translations = { vn };
i18n.missingTranslation = (value) => value;
i18n.missingPlaceholder = (value) => value;

export { vn };
export default i18n;
