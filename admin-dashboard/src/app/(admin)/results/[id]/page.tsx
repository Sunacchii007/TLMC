"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Result, deleteResult, fetchResults, updateResult } from "@/lib/adminApi";

export default function EditResultPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const resultId = useMemo(() => {
    const id = Number(params.id);
    return Number.isFinite(id) ? id : null;
  }, [params.id]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const [form, setForm] = useState({
    slug: "",
    title: "",
    description: "",
  });

  useEffect(() => {
    if (!resultId) {
      setError("Invalid result id");
      setLoading(false);
      return;
    }

    let alive = true;
    setLoading(true);
    setError(null);

    fetchResults()
      .then((list: Result[]) => {
        if (!alive) return;
        const r = (Array.isArray(list) ? list : []).find((x) => x.id === resultId);
        if (!r) {
          throw new Error("Result not found");
        }

        setForm({
          slug: r.slug ?? "",
          title: r.title ?? "",
          description: r.description ?? "",
        });

        setCurrentImage(r.image ?? null);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e instanceof Error ? e.message : "Failed to load result");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [resultId]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultId) return;

    setSaving(true);
    setError(null);
    setSavedMessage(null);

    try {
      const updated = await updateResult(resultId, {
        slug: form.slug.trim(),
        title: form.title.trim(),
        description: form.description.trim(),
        image_file: imageFile,
      });

      if (updated?.image) setCurrentImage(updated.image);
      setImageFile(null);
      setSavedMessage("Saved");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save result");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!resultId) return;

    const ok = window.confirm("Delete this result? This cannot be undone.");
    if (!ok) return;

    setDeleting(true);
    setError(null);
    try {
      await deleteResult(resultId);
      router.push("/results");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete result");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Edit Result
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Update result details or delete the result.
          </p>
        </div>

        <Link
          href="/results"
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
        >
          Back
        </Link>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      ) : null}

      {savedMessage ? (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900/40 dark:bg-green-900/20 dark:text-green-200">
          {savedMessage}
        </div>
      ) : null}

      <form
        onSubmit={(e) => void onSave(e)}
        className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
            {currentImage ? (
              <p className="mt-2 break-all text-xs text-gray-500 dark:text-gray-400">
                Current: {currentImage}
              </p>
            ) : null}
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
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              className="mt-1 min-h-[160px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              required
            />
          </label>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {saving ? "Saving..." : "Save"}
          </button>

          <button
            type="button"
            onClick={() => void onDelete()}
            disabled={deleting}
            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-60 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200 dark:hover:bg-red-900/30"
          >
            {deleting ? "Deleting..." : "Delete result"}
          </button>
        </div>
      </form>
    </div>
  );
}
