import { setLang, useLang } from "../i18n/i18n";

/** Switches between English and Portuguese; shows the code of the language it switches to. */
export default function LangToggle() {
    const { lang, t } = useLang();
    const next = lang === "en" ? "pt-BR" : "en";
    return (
        // labels are written in the target language, so the button carries its lang
        <button type="button" lang={next} onClick={() => setLang(next)} aria-label={t.language.switchTo} title={t.language.label}
                className="font-functional font-bold text-bright-gray hover:text-green transition-colors">
            {t.language.code}
        </button>
    );
}
