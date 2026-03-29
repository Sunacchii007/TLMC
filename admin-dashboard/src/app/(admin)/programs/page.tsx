"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Program,
  createProgram,
  deleteProgram,
  fetchPrograms,
} from "@/lib/adminApi";

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    slug: "",
    title: "",
    category: "",
    summary: "",
    audience: "",
    duration: "",
    format: "",
    outcomes_text: "",
    curriculum_text: "",
    delivery_text: "",

    is_upcoming: false,
    upcoming_city: "",
    upcoming_venue: "",
    upcoming_starts_on: "",
    upcoming_ends_on: "",
    upcoming_fee_text: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPrograms();
      setPrograms(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load programs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const canCreate = useMemo(() => {
    return !!form.slug.trim() && !!form.title.trim() && !!form.category.trim();
  }, [form.slug, form.title, form.category]);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canCreate) return;

    setCreating(true);
    setError(null);
    try {
      await createProgram({
        slug: form.slug.trim(),
        title: form.title.trim(),
        category: form.category.trim(),
        image_file: imageFile,
        summary: form.summary.trim() || null,
        audience: form.audience.trim() || null,
        duration: form.duration.trim() || null,
        format: form.format.trim() || null,
        outcomes: splitLines(form.outcomes_text),
        curriculum: splitLines(form.curriculum_text),
        delivery: splitLines(form.delivery_text),

        is_upcoming: form.is_upcoming,
        upcoming_city: form.is_upcoming ? (form.upcoming_city.trim() || null) : null,
        upcoming_venue: form.is_upcoming ? (form.upcoming_venue.trim() || null) : null,
        upcoming_starts_on: form.is_upcoming ? (form.upcoming_starts_on || null) : null,
        upcoming_ends_on: form.is_upcoming ? (form.upcoming_ends_on || null) : null,
        upcoming_fee_text: form.is_upcoming ? (form.upcoming_fee_text.trim() || null) : null,
      });

      setForm({
        slug: "",
        title: "",
        category: "",
        summary: "",
        audience: "",
        duration: "",
        format: "",
        outcomes_text: "",
        curriculum_text: "",
        delivery_text: "",

        is_upcoming: false,
        upcoming_city: "",
        upcoming_venue: "",
        upcoming_starts_on: "",
        upcoming_ends_on: "",
        upcoming_fee_text: "",
      });
      setImageFile(null);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create program");
    } finally {
      setCreating(false);
    }
  };

  const onDelete = async (p: Program) => {
    const ok = window.confirm(`Delete program: ${p.title}?`);
    if (!ok) return;

    setDeletingId(p.id);
    setError(null);
    try {
      await deleteProgram(p.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete program");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Programs
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Create, edit, and delete programs shown on the frontend.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
        >
          Refresh
        </button>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      ) : null}

      <form
        onSubmit={(e) => void onCreate(e)}
        className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
      >
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
          Create program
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
              placeholder="leadership-program"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Category
            </span>
            <input
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              placeholder="Leadership"
              required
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
              placeholder="Leadership Program"
              required
            />
          </label>

          <label className="block md:col-span-2">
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
              Summary (optional)
            </span>
            <textarea
              value={form.summary}
              onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
              className="mt-1 min-h-[90px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <div className="md:col-span-2 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-950">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_upcoming}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    is_upcoming: e.target.checked,
                  }))
                }
                className="h-4 w-4"
              />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Mark as upcoming program (event)
              </span>
            </label>

            {form.is_upcoming ? (
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    City
                  </span>
                  <input
                    value={form.upcoming_city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_city: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Venue
                  </span>
                  <input
                    value={form.upcoming_venue}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_venue: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Starts on
                  </span>
                  <input
                    type="date"
                    value={form.upcoming_starts_on}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        upcoming_starts_on: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Ends on
                  </span>
                  <input
                    type="date"
                    value={form.upcoming_ends_on}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        upcoming_ends_on: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    required
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Fee text
                  </span>
                  <input
                    value={form.upcoming_fee_text}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        upcoming_fee_text: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
                    placeholder="3750 GBP Per Attendee"
                    required
                  />
                </label>
              </div>
            ) : null}
          </div>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Audience (optional)
            </span>
            <input
              value={form.audience}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, audience: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Duration (optional)
            </span>
            <input
              value={form.duration}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, duration: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Format (optional)
            </span>
            <input
              value={form.format}
              onChange={(e) => setForm((prev) => ({ ...prev, format: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <div className="hidden md:block" />

          <label className="block md:col-span-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Outcomes (one per line)
            </span>
            <textarea
              value={form.outcomes_text}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, outcomes_text: e.target.value }))
              }
              className="mt-1 min-h-[90px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Curriculum (one per line)
            </span>
            <textarea
              value={form.curriculum_text}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, curriculum_text: e.target.value }))
              }
              className="mt-1 min-h-[90px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Delivery (one per line)
            </span>
            <textarea
              value={form.delivery_text}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, delivery_text: e.target.value }))
              }
              className="mt-1 min-h-[90px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
            />
          </label>
        </div>

        <div className="mt-4">
          <button
            type="submit"
            disabled={creating || !canCreate}
            className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {creating ? "Creating..." : "Create"}
          </button>
        </div>
      </form>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead className="bg-gray-50 dark:bg-white/[0.03]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Slug
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Category
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {loading ? (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-gray-600 dark:text-gray-300"
                    colSpan={4}
                  >
                    Loading...
                  </td>
                </tr>
              ) : programs.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-gray-600 dark:text-gray-300"
                    colSpan={4}
                  >
                    No programs found.
                  </td>
                </tr>
              ) : (
                programs.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-white/[0.03]">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                      {p.title}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {p.slug}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {p.category}
                    </td>
                    <td className="px-4 py-3 text-right text-sm">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/programs/${p.id}`}
                          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => void onDelete(p)}
                          disabled={deletingId === p.id}
                          className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-60 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200 dark:hover:bg-red-900/30"
                        >
                          {deletingId === p.id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
