"use client";

import { useState, useRef, useCallback } from "react";

export default function FileConverter() {
  const [base64Result, setBase64Result] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [mimeType, setMimeType] = useState("");
  const [includeDataUri, setIncludeDataUri] = useState(true);
  const [urlSafe, setUrlSafe] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [decodeInput, setDecodeInput] = useState("");
  const [decodePreview, setDecodePreview] = useState<string | null>(null);
  const [decodeError, setDecodeError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toUrlSafe = (base64: string): string => {
    return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setFileName(file.name);
      setFileSize(file.size);
      setMimeType(file.type);
      setCopied(false);

      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(",")[1];

        let finalBase64 = urlSafe ? toUrlSafe(base64Data) : base64Data;

        if (includeDataUri) {
          finalBase64 = `data:${file.type};base64,${finalBase64}`;
        }

        setBase64Result(finalBase64);

        // Set image preview if it's an image
        if (file.type.startsWith("image/")) {
          setImagePreview(result);
        } else {
          setImagePreview(null);
        }
      };
      reader.readAsDataURL(file);
    },
    [includeDataUri, urlSafe]
  );

  const handleCopy = async () => {
    if (base64Result) {
      await navigator.clipboard.writeText(base64Result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (base64Result) {
      const blob = new Blob([base64Result], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName || "file"}.base64.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleClear = () => {
    setBase64Result("");
    setFileName("");
    setFileSize(0);
    setMimeType("");
    setImagePreview(null);
    setCopied(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Decode Base64 to preview/download
  const handleDecodePreview = useCallback(() => {
    setDecodeError("");
    setDecodePreview(null);

    if (!decodeInput.trim()) return;

    try {
      let base64String = decodeInput.trim();
      let detectedMime = "application/octet-stream";

      // Check if it's a data URI
      if (base64String.startsWith("data:")) {
        const matches = base64String.match(/^data:([^;]+);base64,(.+)$/);
        if (matches) {
          detectedMime = matches[1];
          base64String = matches[2];
        }
      }

      // Convert URL-safe to standard if needed
      if (base64String.includes("-") || base64String.includes("_")) {
        base64String = base64String.replace(/-/g, "+").replace(/_/g, "/");
        const padding = base64String.length % 4;
        if (padding) {
          base64String += "=".repeat(4 - padding);
        }
      }

      // Validate Base64
      atob(base64String);

      const fullDataUri = `data:${detectedMime};base64,${base64String}`;

      if (detectedMime.startsWith("image/")) {
        setDecodePreview(fullDataUri);
      } else {
        // For non-images, just show that it's valid
        setDecodePreview(fullDataUri);
      }
    } catch {
      setDecodeError("Invalid Base64 string. Please check your input.");
    }
  }, [decodeInput]);

  const handleDownloadDecoded = () => {
    if (!decodePreview) return;

    const a = document.createElement("a");
    a.href = decodePreview;
    a.download = "decoded-file";
    a.click();
  };

  return (
    <div id="file-converter" className="space-y-6">
      {/* File to Base64 */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">
          File to Base64
        </h2>

        <div className="flex flex-wrap gap-4 mb-4">
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={includeDataUri}
              onChange={(e) => setIncludeDataUri(e.target.checked)}
              className="w-4 h-4 text-sky-500 rounded focus:ring-sky-500"
            />
            Include data URI prefix
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={urlSafe}
              onChange={(e) => setUrlSafe(e.target.checked)}
              className="w-4 h-4 text-sky-500 rounded focus:ring-sky-500"
            />
            URL-safe Base64
          </label>
        </div>

        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-sky-400 transition">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            className="hidden"
            id="file-input"
          />
          <label
            htmlFor="file-input"
            className="cursor-pointer block"
          >
            <div className="text-4xl mb-2">📁</div>
            <p className="text-slate-600">
              Click to select a file or drag and drop
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Supports any file type
            </p>
          </label>
        </div>

        {fileName && (
          <div className="mt-4 p-4 bg-slate-50 rounded-lg">
            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
              <span>
                <strong>File:</strong> {fileName}
              </span>
              <span>
                <strong>Size:</strong> {formatBytes(fileSize)}
              </span>
              <span>
                <strong>Type:</strong> {mimeType || "Unknown"}
              </span>
            </div>
          </div>
        )}

        {imagePreview && (
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-700 mb-2">Preview:</p>
            <img
              src={imagePreview}
              alt="Preview"
              className="max-w-full max-h-64 rounded-lg border border-slate-200"
            />
          </div>
        )}

        {base64Result && (
          <>
            <div className="mt-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Base64 Output
              </label>
              <textarea
                value={base64Result}
                readOnly
                className="input-field bg-slate-50"
                rows={6}
              />
              <p className="text-xs text-slate-500 mt-1">
                Characters: {base64Result.length}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-4">
              <button onClick={handleCopy} className="btn-primary">
                {copied ? "Copied!" : "Copy Base64"}
              </button>
              <button onClick={handleDownload} className="btn-secondary">
                Download as Text
              </button>
              <button onClick={handleClear} className="btn-secondary">
                Clear
              </button>
            </div>
          </>
        )}
      </div>

      {/* Base64 to File Preview */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">
          Base64 to Image Preview
        </h2>

        <textarea
          value={decodeInput}
          onChange={(e) => setDecodeInput(e.target.value)}
          placeholder="Paste Base64 string (with or without data URI prefix)..."
          className="input-field"
          rows={4}
        />
        <p className="text-xs text-slate-500 mt-1">
          Characters: {decodeInput.length}
        </p>

        {decodeError && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {decodeError}
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={handleDecodePreview} className="btn-primary">
            Preview / Validate
          </button>
          {decodePreview && (
            <button onClick={handleDownloadDecoded} className="btn-secondary">
              Download File
            </button>
          )}
          <button
            onClick={() => {
              setDecodeInput("");
              setDecodePreview(null);
              setDecodeError("");
            }}
            className="btn-secondary"
          >
            Clear
          </button>
        </div>

        {decodePreview && decodePreview.startsWith("data:image/") && (
          <div className="mt-4">
            <p className="text-sm font-medium text-slate-700 mb-2">
              Image Preview:
            </p>
            <img
              src={decodePreview}
              alt="Decoded preview"
              className="max-w-full max-h-64 rounded-lg border border-slate-200"
            />
          </div>
        )}

        {decodePreview && !decodePreview.startsWith("data:image/") && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            Valid Base64 data detected. Click "Download File" to save.
          </div>
        )}
      </div>
    </div>
  );
}
