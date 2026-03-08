"use client";

import { useState } from "react";

interface OutreachSectionProps {
  coldEmail: {
    subject: string;
    body: string;
  };
  linkedInDM: string;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function OutreachSection({
  coldEmail,
  linkedInDM,
}: OutreachSectionProps) {
  return (
    <div className="space-y-6">
      {/* Cold Email */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Cold Outreach Email</h3>
          <CopyButton
            text={`Subject: ${coldEmail.subject}\n\n${coldEmail.body}`}
          />
        </div>
        <div className="space-y-3">
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Subject
            </span>
            <p className="text-gray-300 text-sm mt-1">{coldEmail.subject}</p>
          </div>
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Body
            </span>
            <p className="text-gray-300 text-sm mt-1 whitespace-pre-wrap">
              {coldEmail.body}
            </p>
          </div>
        </div>
      </div>

      {/* LinkedIn DM */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">LinkedIn DM</h3>
          <CopyButton text={linkedInDM} />
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">{linkedInDM}</p>
      </div>
    </div>
  );
}
