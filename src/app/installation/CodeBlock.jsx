import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";
import { useLang } from "../i18n/i18n";

export default function CodeBlock({ code }) {
    const { t } = useLang();
    const [status, setStatus] = useState(null); // null | "copied" | "failed"
    const flash = s => { setStatus(s); setTimeout(() => setStatus(null), 2000); };
    // clipboard is missing outside secure contexts and may be denied; the text stays selectable
    const copy = () => (navigator.clipboard?.writeText(code) ?? Promise.reject(new Error("no clipboard")))
        .then(() => flash("copied"), () => flash("failed"));
    return (
        <div className="relative mt-3 rounded-xl bg-base-gray">
            <pre className="p-4 mr-12 [scrollbar-width:thin] font-mono text-xs md:text-sm text-bright-green whitespace-pre overflow-x-auto">{code}</pre>
            <button onClick={copy} aria-label={t.install.copy}
                    className="absolute top-2 right-2 p-2 rounded-lg bg-base-gray text-bright-gray hover:text-green transition-colors">
                {status === "copied" ? <FaCheck className="text-green"/> : <FaRegCopy/>}
            </button>
            <p role="status" className="px-4 pb-3 -mt-2 font-functional text-xs text-amber empty:hidden">
                {status === "failed" ? t.install.copyFailed : status === "copied" ? <span className="sr-only">{t.install.copied}</span> : null}
            </p>
        </div>
    );
}
