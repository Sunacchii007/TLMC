"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Program,
  deleteProgram,
  fetchPrograms,
  updateProgram,
} from "@/lib/adminApi";

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function EditProgramPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const programId = useMemo(() => {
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

  useEffect(() => {
    if (!programId) {
      setError("Invalid program id");
      setLoading(false);
      return;
    }

    let alive = true;
    setLoading(true);
    setError(null);

    fetchPrograms()
      .then((list: Program[]) => {
        if (!alive) return;
        const program = list.find((p) => p.id === programId);
        if (!program) {
          throw new Error("Program not found");
        }

        setForm({
          slug: program.slug ?? "",
          title: program.title ?? "",
          category: program.category ?? "",
          summary: program.summary ?? "",
          audience: program.audience ?? "",
          duration: program.duration ?? "",
          format: program.format ?? "",
          outcomes_text: (program.outcomes ?? []).join("\n"),
          curriculum_text: (program.curriculum ?? []).join("\n"),
          delivery_text: (program.delivery ?? []).join("\n"),

          is_upcoming: !!program.is_upcoming,
          upcoming_city: program.upcoming_city ?? "",
          upcoming_venue: program.upcoming_venue ?? "",
          upcoming_starts_on: (program.upcoming_starts_on ?? "").slice(0, 10),
          upcoming_ends_on: (program.upcoming_ends_on ?? "").slice(0, 10),
          upcoming_fee_text: program.upcoming_fee_text ?? "",
        });

        setCurrentImage(program.image ?? null);
      })
      .catch((e) => {
        if (!alive) return;
        setError(e instanceof Error ? e.message : "Failed to load program");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [programId]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!programId) return;

    setSaving(true);
    setError(null);
    setSavedMessage(null);

    try {
      const updated = await updateProgram(programId, {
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

      if (updated?.image) setCurrentImage(updated.image);
      setImageFile(null);
      setSavedMessage("Saved");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save program");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!programId) return;

    const ok = window.confirm("Delete this program? This cannot be undone.");
    if (!ok) return;

    setDeleting(true);
    setError(null);
    try {
      await deleteProgram(programId);
      router.push("/programs");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete program");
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
            Edit Program
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Update program details or delete the program.
          </p>
        </div>

        <Link
          href="/programs"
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
              Category
            </span>
            <input
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value }))
              }
              className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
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
            {currentImage ? (
              <p className="mt-2 break-all text-xs text-gray-500 dark:text-gray-400">
                Current: {currentImage}
              </p>
            ) : null}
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
            {deleting ? "Deleting..." : "Delete program"}
          </button>
        </div>
      </form>
    </div>
  );
}
