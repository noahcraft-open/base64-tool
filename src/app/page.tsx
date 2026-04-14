import EncoderDecoder from "@/components/EncoderDecoder";
import FileConverter from "@/components/FileConverter";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
          Base64 Encoder & Decoder
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Free online tool to encode text to Base64 and decode Base64 to text.
          Convert files to Base64, preview Base64 images, and use URL-safe
          encoding. Works entirely in your browser - your data stays private.
        </p>
      </section>

      {/* Main Tool Section */}
      <section className="space-y-8 mb-16">
        <EncoderDecoder />
        <FileConverter />
      </section>

      {/* What is Base64 Section */}
      <section className="card p-6 mb-8">
        <h2 className="text-2xl font-semibold text-slate-800 mb-4">
          What is Base64 Encoding?
        </h2>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 mb-4">
            Base64 is a binary-to-text encoding scheme that converts binary data
            into an ASCII string format. It uses 64 printable characters (A-Z,
            a-z, 0-9, +, and /) to represent binary data, making it safe to
            transmit through text-based protocols like email or HTTP.
          </p>
          <p className="text-slate-600 mb-4">
            Common use cases for Base64 encoding include:
          </p>
          <ul className="list-disc pl-6 text-slate-600 space-y-2">
            <li>Embedding images directly in HTML or CSS (data URIs)</li>
            <li>Encoding email attachments (MIME)</li>
            <li>Storing binary data in JSON or XML</li>
            <li>Transmitting data through URL parameters</li>
            <li>Basic authentication headers in HTTP</li>
          </ul>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="card p-6 mb-8">
        <h2 className="text-2xl font-semibold text-slate-800 mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              How do I encode text to Base64?
            </h3>
            <p className="text-slate-600">
              Simply paste your text into the input field, select "Encode" mode,
              and click the Encode button. The Base64-encoded result will appear
              instantly. You can then copy it to your clipboard or download it
              as a text file.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              How do I decode Base64 to text?
            </h3>
            <p className="text-slate-600">
              Switch to "Decode" mode, paste your Base64 string into the input
              field, and click Decode. The original text will be revealed. This
              works with both standard and URL-safe Base64 formats.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              What is URL-safe Base64?
            </h3>
            <p className="text-slate-600">
              URL-safe Base64 replaces the characters + and / with - and _
              respectively, and removes trailing = padding. This makes the
              encoded string safe to use in URLs without additional encoding.
              Toggle the "URL-safe Base64" option to use this format.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              Can I convert files to Base64?
            </h3>
            <p className="text-slate-600">
              Yes! Use the "File to Base64" section to upload any file. The tool
              will convert it to a Base64 string. You can optionally include the
              data URI prefix (like data:image/png;base64,) which is useful for
              embedding images directly in HTML or CSS.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              Is my data secure when using this tool?
            </h3>
            <p className="text-slate-600">
              Absolutely. All encoding and decoding happens entirely in your
              browser using JavaScript. Your data never leaves your device and
              is not sent to any server. You can even use this tool offline once
              the page is loaded.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              How do I preview a Base64 image?
            </h3>
            <p className="text-slate-600">
              Paste your Base64 image string (with or without the data URI
              prefix) into the "Base64 to Image Preview" section and click
              "Preview / Validate". If it's a valid image, it will be displayed
              immediately. You can also download the decoded image file.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              Why does Base64 increase file size?
            </h3>
            <p className="text-slate-600">
              Base64 encoding represents 3 bytes of binary data using 4
              characters, resulting in approximately 33% larger file sizes. This
              overhead is the trade-off for being able to safely transmit binary
              data through text-based systems.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 text-center">
          <div className="text-3xl mb-3">🔒</div>
          <h3 className="font-semibold text-slate-800 mb-2">100% Private</h3>
          <p className="text-sm text-slate-600">
            All processing happens in your browser. Your data never leaves your
            device.
          </p>
        </div>
        <div className="card p-6 text-center">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="font-semibold text-slate-800 mb-2">Instant Results</h3>
          <p className="text-sm text-slate-600">
            No server roundtrips. Get your encoded or decoded results
            immediately.
          </p>
        </div>
        <div className="card p-6 text-center">
          <div className="text-3xl mb-3">🌐</div>
          <h3 className="font-semibold text-slate-800 mb-2">Works Offline</h3>
          <p className="text-sm text-slate-600">
            Once loaded, the tool works without an internet connection.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 pt-8 pb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Base64 Tool. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-sm text-slate-500">
            <a
              href="https://policycraft-blond.vercel.app"
              className="hover:text-slate-700"
            >
              Privacy Policy Generator
            </a>
            <a
              href="https://metatag-generator-flame.vercel.app"
              className="hover:text-slate-700"
            >
              Meta Tag Generator
            </a>
            <a
              href="https://robotstxt-generator-ten.vercel.app"
              className="hover:text-slate-700"
            >
              Robots.txt Generator
            </a>
            <a
              href="https://json-formatter-three-pi.vercel.app"
              className="hover:text-slate-700"
            >
              JSON Formatter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
