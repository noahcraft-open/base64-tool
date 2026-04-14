"use client";

import { useState, useCallback } from "react";

type Mode = "encode" | "decode";

export default function EncoderDecoder() {
  const [mode, setMode] = useState<Mode>("encode");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const toUrlSafe = (base64: string): string => {
    return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };

  const fromUrlSafe = (urlSafeBase64: string): string => {
    let base64 = urlSafeBase64.replace(/-/g, "+").replace(/_/g, "/");
    const padding = base64.length % 4;
    if (padding) {
      base64 += "=".repeat(4 - padding);
    }
    return base64;
  };

  const handleProcess = useCallback(() => {
    setError("");
    setCopied(false);

    if (!input.trim()) {
      setOutput("");
      return;
    }

    try {
      if (mode === "encode") {
        const encoded = btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16))
          )
        );
        setOutput(urlSafe ? toUrlSafe(encoded) : encoded);
      } else {
        const base64 = urlSafe ? fromUrlSafe(input) : input;
        const decoded = decodeURIComponent(
          Array.prototype.map
            .call(atob(base64), (c: string) => {
              return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join("")
        );
        setOutput(decoded);
      }
    } catch {
      setError(
        mode === "decode"
          ? "Invalid Base64 string. Please check your input."
          : "Unable to encode the input. Please check for unsupported characters."
      );
      setOutput("");
    }
  }, [input, mode, urlSafe]);

  const handleCopy = async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleSwap = () => {
    setInput(output);
    setOutput("");
    setMode(mode === "encode" ? "decode" : "encode");
    setError("");
    setCopied(false);
  };

  return (
    <div id="encoder" className="card p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Text Encoder / Decoder
      </h2>

      {/* Mode Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => {
            setMode("encode");
            setOutput("");
            setError("");
          }}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            mode === "encode" ? "tab-active" : "tab-inactive"
          }`}
        >
          Encode
        </button>
        <button
          onClick={() => {
            setMode("decode");
            setOutput("");
            setError("");
          }}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            mode === "decode" ? "tab-active" : "tab-inactive"
          }`}
        >
          Decode
        </button>
      </div>

      {/* URL-safe toggle */}
      <label className="flex items-center gap-2 mb-4 text-sm text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={urlSafe}
          onChange={(e) => setUrlSafe(e.target.checked)}
          className="w-4 h-4 text-sky-500 rounded focus:ring-sky-500"
        />
        URL-safe Base64 (replace +/ with -_)
      </label>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {mode === "encode" ? "Text Input" : "Base64 Input"}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === "encode"
                ? "Enter text to encode..."
                : "Enter Base64 string to decode..."
            }
            className="input-field"
            rows={6}
          />
          <p className="text-xs text-slate-500 mt-1">
            Characters: {input.length}
          </p>
        </div>

        {/* Output */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {mode === "encode" ? "Base64 Output" : "Decoded Text"}
          </label>
          <textarea
            value={output}
            readOnly
            placeholder="Result will appear here..."
            className="input-field bg-slate-50"
            rows={6}
          />
          <p className="text-xs text-slate-500 mt-1">
            Characters: {output.length}
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-4">
        <button onClick={handleProcess} className="btn-primary">
          {mode === "encode" ? "Encode" : "Decode"}
        </button>
        <button onClick={handleCopy} className="btn-secondary" disabled={!output}>
          {copied ? "Copied!" : "Copy Result"}
        </button>
        <button onClick={handleSwap} className="btn-secondary" disabled={!output}>
          Swap & Switch Mode
        </button>
        <button onClick={handleClear} className="btn-secondary">
          Clear
        </button>
      </div>
    </div>
  );
}
