import { useState } from "react";
import { FaCheck, FaRegCopy } from "react-icons/fa";

export default function CodeBlock({ code }) {
    const [copied, setCopied] = useState(false);
    // clipboard is missing outside secure contexts and may be denied; the text stays selectable
    const copy = () => navigator.clipboard?.writeText(code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
    return (
        <div className="relative mt-3 rounded-xl bg-base-gray">
            <pre className="p-4 pr-12 font-mono text-xs md:text-sm text-bright-green whitespace-pre-wrap break-all">{code}</pre>
            <button onClick={copy} aria-label="Copy to clipboard"
                    className="absolute top-3 right-3 text-bright-gray hover:text-green transition-colors">
                {copied ? <FaCheck className="text-green"/> : <FaRegCopy/>}
            </button>
        </div>
    );
}
