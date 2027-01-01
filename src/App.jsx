import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [quoteData, setQuoteData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "https://api.quotable.kurokeita.dev/api/quotes/random",
      );
      setQuoteData(res.data.quote);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const authorName = quoteData?.author?.name || quoteData?.author || "";

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl min-h-[420px] bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm flex flex-col justify-between text-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            Quote Generator
          </p>

          <h1 className="text-3xl font-bold text-slate-900 mt-2">
            Daily Quotes
          </h1>

          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-slate-200" />
            <span className="text-3xl leading-none font-serif text-blue-600 select-none">
              &ldquo;
            </span>
            <span className="h-px w-10 bg-slate-200" />
          </div>
        </div>

        <div className="my-6 flex-1 flex flex-col items-center justify-center px-2">
          <blockquote className="text-xl md:text-2xl text-slate-800 leading-relaxed font-medium">
            {loading
              ? "Loading..."
              : quoteData?.content
                ? `“${quoteData.content}”`
                : "No quote found."}
          </blockquote>

          <p className="mt-4 text-sm text-emerald-700 font-semibold tracking-wide">
            {authorName ? `— ${authorName}` : ""}
          </p>
        </div>

        <button
          onClick={fetchQuote}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.99] transition disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Fetching..." : "New Quote"}
        </button>
      </div>
    </main>
  );
}

export default App;
