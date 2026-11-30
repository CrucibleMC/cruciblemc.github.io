import { useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { syncSchemeAcrossTabs, toggleScheme } from "../theme";
import { useLang } from "../i18n/i18n";

/** Both labels are rendered; CSS (.when-light/.when-dark) shows the one for the current scheme. */
export default function ThemeToggle({ className = "" }) {
    useEffect(syncSchemeAcrossTabs, []);
    const { t } = useLang();
    return (
        <button type="button" onClick={toggleScheme} className={`text-bright-gray hover:text-green transition-colors ${className}`}>
            <span className="when-light"><FaMoon className="text-2xl" aria-hidden/><span className="sr-only">{t.theme.toDark}</span></span>
            <span className="when-dark"><FaSun className="text-2xl" aria-hidden/><span className="sr-only">{t.theme.toLight}</span></span>
        </button>
    );
}
