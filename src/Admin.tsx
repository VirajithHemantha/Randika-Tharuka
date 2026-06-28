import React, { useState } from "react";
import { Copy, Link as LinkIcon, Check } from "lucide-react";

export default function Admin() {
  const [prefix, setPrefix] = useState("Mr.");
  const [guestName, setGuestName] = useState("");
  const [generatedLink, setGeneratedLink] = useState("");
  const [generatedMessage, setGeneratedMessage] = useState("");
  
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const generateLinkAndMessage = () => {
    if (!guestName.trim()) return;

    const baseUrl = window.location.origin;
    // Bundle prefix and name together so it displays nicely on the invitation
    const fullName = `${prefix} ${guestName.trim()}`;
    const urlSafeName = fullName.replace(/\s+/g, "_");
    
    const newLink = `${baseUrl}?to=${urlSafeName}`;
    setGeneratedLink(newLink);

    const messageTemplate = `Dear ${prefix} ${guestName.trim()} ❤️

With joyful hearts, we warmly invite you and your family to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${newLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Randika & Tharuka`;

    setGeneratedMessage(messageTemplate);
    
    // Reset copy states
    setCopiedLink(false);
    setCopiedMessage(false);
  };

  const copyToClipboard = async (text: string, type: 'link' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedMessage(true);
        setTimeout(() => setCopiedMessage(false), 2000);
      }
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] font-montserrat flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden border border-[#d4af37]/20">
        
        {/* Header */}
        <div className="bg-[#045e54] px-6 py-8 text-center">
          <h1 className="font-cinzel text-2xl md:text-3xl text-[#f7e7ce] font-bold tracking-widest uppercase">
            Wedding Invitation Link Generator
          </h1>
          <p className="text-[#f7e7ce]/80 text-xs tracking-widest mt-2 uppercase">
            Randika & Tharuka
          </p>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                Prefix
              </label>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37]"
              >
                <option value="Mr.">Mr.</option>
                <option value="Mrs.">Mrs.</option>
                <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                <option value="Family">Family</option>
                <option value="Dear">Dear</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                Guest Name
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Sanjaya"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] placeholder:text-slate-400"
              />
            </div>
          </div>

          <button
            onClick={generateLinkAndMessage}
            disabled={!guestName.trim()}
            className="w-full bg-[#0d3f38] text-white py-4 rounded-xl font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#045e54] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Link
          </button>

          {/* Results Section */}
          {generatedLink && (
            <div className="mt-8 pt-8 border-t border-slate-100 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Generated Link */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                  <LinkIcon size={16} /> Generated Link
                </label>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                  <p className="text-xs text-slate-600 font-mono break-all line-clamp-2 sm:line-clamp-none">
                    {generatedLink}
                  </p>
                  <button
                    onClick={() => copyToClipboard(generatedLink, 'link')}
                    className="shrink-0 flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors shadow-sm w-full sm:w-auto justify-center"
                  >
                    {copiedLink ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copiedLink ? "Copied!" : "Copy Link Only"}
                  </button>
                </div>
              </div>

              {/* Generated Message */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-[#d4af37] uppercase tracking-widest flex items-center gap-2">
                  <LinkIcon size={16} /> Invitation Message
                </label>
                <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                  <div className="p-4 md:p-6 bg-white whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-serif">
                    {generatedMessage}
                  </div>
                  <div className="bg-slate-100 p-4 border-t border-slate-200 flex justify-end">
                    <button
                      onClick={() => copyToClipboard(generatedMessage, 'message')}
                      className="flex items-center justify-center gap-2 bg-[#d4af37] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#c5a02e] transition-colors shadow-md w-full sm:w-auto"
                    >
                      {copiedMessage ? <Check size={16} /> : <Copy size={16} />}
                      {copiedMessage ? "Message Copied!" : "Copy Full Message"}
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
