"use client";

import { useState } from "react";
import { Card } from "@/components/Card";
import { mockBook } from "@/lib/mockData";

export default function NewBookPage() {
  const [title, setTitle] = useState(mockBook.title);
  const [savedTitle, setSavedTitle] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">Create book</h1>
        <p className="mt-1 text-sm text-slate-600">
          Start by giving the book a clear, reader-facing title. Links can route
          people to different stores later.
        </p>
      </header>

      <Card title="Book details">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-slate-500 focus:outline-none"
              placeholder="e.g. The Tiny Launch Manual"
            />
            <p className="mt-1 text-xs text-slate-500">
              Readers will see this in some dashboards and in your internal
              reporting.
            </p>
          </div>

          <button
            onClick={() => setSavedTitle(title)}
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Save book
          </button>

          {savedTitle && (
            <p className="text-xs text-emerald-700">
              Book saved as <span className="font-medium">{savedTitle}</span>{" "}
              (mock only — no backend yet).
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}


