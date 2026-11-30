import { useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { syncSchemeAcrossTabs, toggleScheme } from "../theme";

/** Both labels are rendered; CSS (.when-light/.when-dark) shows the one for the current scheme. */
export default function ThemeToggle({ className = "" }) {
    useEffect(syncSchemeAcrossTabs, []);
    return (
        <button type="button" onClick={toggleScheme} className={`text-bright-gray hover:text-green transition-colors ${className}`}>
            <span className="when-light"><FaMoon className="text-2xl" aria-hidden/><span className="sr-only">Switch to dark theme</span></span>
            <span className="when-dark"><FaSun className="text-2xl" aria-hidden/><span className="sr-only">Switch to light theme</span></span>
        </button>
    );
}
