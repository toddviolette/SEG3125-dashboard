import { useTranslation } from "react-i18next";

function LanguageToggler() {
  const { i18n } = useTranslation();

  const currentLanguage = i18n.language;

  return (
    <div className="language-toggle">
      <button
        type="button"
        className={currentLanguage === "en" ? "active-language" : ""}
        onClick={() => i18n.changeLanguage("en")}
      >
        EN
      </button>

      <span>|</span>

      <button
        type="button"
        className={currentLanguage === "fr" ? "active-language" : ""}
        onClick={() => i18n.changeLanguage("fr")}
      >
        FR
      </button>
    </div>
  );
}

export default LanguageToggler;