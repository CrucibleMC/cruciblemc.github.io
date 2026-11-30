import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

export default function CodeBlock({ code }) {
    const [status, setStatus] = useState(null); // null | "copied" | "failed"
    const flash = s => { setStatus(s); setTimeout(() => setStatus(null), 2000); };
    // clipboard is missing outside secure contexts and may be denied; the text stays selectable
    const copy = () => (navigator.clipboard?.writeText(code) ?? Promise.reject(new Error("no clipboard")))
        .then(() => flash("copied"), () => flash("failed"));
    return (
        <div className="relative mt-3 rounded-xl bg-base-gray">
            <pre className="p-4 pr-12 font-mono text-xs md:text-sm text-bright-green whitespace-pre-wrap break-all">{code}</pre>
            <button onClick={copy} aria-label="Copy to clipboard"
                    className="absolute top-3 right-3 text-bright-gray hover:text-green transition-colors">
                {status === "copied" ? <FaCheck className="text-green"/> : <FaRegCopy/>}
            </button>
            <p role="status" className="px-4 pb-3 -mt-2 font-functional text-xs text-amber empty:hidden">
                {status === "failed" ? "Couldn't copy. Select the text and copy it by hand." : status === "copied" ? <span className="sr-only">Copied</span> : null}
            </p>
        </div>
    );
}
