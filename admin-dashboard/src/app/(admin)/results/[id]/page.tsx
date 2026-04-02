"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Result, fetchResults, updateResult } from "@/lib/adminApi";

export default function EditResultPage() {
  const params = useParams<{ id?: string | string[] }>();
  const router = useRouter();

  const rawId = Array.isArray(params?.id) ? params?.id[0] : params?.id;
  const resultId = rawId ? Number(rawId) : NaN;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    slug: "",
    title: "",
    description: "",
  });

  const canSave = useMemo(() => {
    return !!form.slug.trim() && !!form.title.trim() && !!form.description.trim();
  }, [form.slug, form.title, form.description]);

  const load = useCallback(async () => {
    if (!Number.isFinite(resultId)) {
      setError("Invalid result id");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await fetchResults();
      const found = (Array.isArray(results) ? results : []).find((r) => r.id === resultId) ?? null;
      setResult(found);

      if (!found) {
        setError("Result not found");
        return;
      }

      setForm({
        slug: found.slug ?? "",
        title: found.title ?? "",
        description: found.description ?? "",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load result");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [resultId]);

  useEffect(() => {
    void load();
  }, [load]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(resultId) || !canSave) return;

    setSaving(true);
    setError(null);

    try {
      await updateResult(resultId, {
        slug: form.slug.trim(),
        title: form.title.trim(),
        description: form.description.trim(),
        image_file: imageFile,
      });

      router.push("/results");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update result");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Edit result
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {result ? result.title : ""}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
          >
            Refresh
          </button>
          <Link
            href="/results"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
          >
            Back
          </Link>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          Loading...
        </div>
      ) : !result ? (
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          Result unavailable.
        </div>
      ) : (
        <form
          onSubmit={(e) => void onSave(e)}
          className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            Result details
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Slug
              </span>
              <input
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Image (optional)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Title
              </span>
              <input
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                required
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Description
              </span>
              <textarea
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                className="mt-1 min-h-[160px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                required
              />
            </label>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="submit"
              disabled={!canSave || saving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
