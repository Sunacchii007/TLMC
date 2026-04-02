"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Program, fetchPrograms, updateProgram } from "@/lib/adminApi";

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function joinLines(value?: string[] | null): string {
  return (value ?? []).join("\n");
}

export default function EditProgramPage() {
  const params = useParams<{ id?: string | string[] }>();
  const router = useRouter();

  const rawId = Array.isArray(params?.id) ? params?.id[0] : params?.id;
  const programId = rawId ? Number(rawId) : NaN;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [program, setProgram] = useState<Program | null>(null);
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

  const canSave = useMemo(() => {
    return !!form.slug.trim() && !!form.title.trim() && !!form.category.trim();
  }, [form.slug, form.title, form.category]);

  const load = useCallback(async () => {
    if (!Number.isFinite(programId)) {
      setError("Invalid program id");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const programs = await fetchPrograms();
      const found = programs.find((p) => p.id === programId) ?? null;
      setProgram(found);

      if (!found) {
        setError("Program not found");
        return;
      }

      setForm({
        slug: found.slug ?? "",
        title: found.title ?? "",
        category: found.category ?? "",
        summary: found.summary ?? "",
        audience: found.audience ?? "",
        duration: found.duration ?? "",
        format: found.format ?? "",
        outcomes_text: joinLines(found.outcomes),
        curriculum_text: joinLines(found.curriculum),
        delivery_text: joinLines(found.delivery),

        is_upcoming: Boolean(found.is_upcoming),
        upcoming_city: found.upcoming_city ?? "",
        upcoming_venue: found.upcoming_venue ?? "",
        upcoming_starts_on: found.upcoming_starts_on ?? "",
        upcoming_ends_on: found.upcoming_ends_on ?? "",
        upcoming_fee_text: found.upcoming_fee_text ?? "",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load program");
    } finally {
      setLoading(false);
    }
  }, [programId]);

  useEffect(() => {
    void load();
  }, [load]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(programId) || !canSave) return;

    setSaving(true);
    setError(null);

    try {
      await updateProgram(programId, {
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

      router.push("/programs");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update program");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Edit program
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {program ? program.title : ""}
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
            href="/programs"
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
      ) : !program ? (
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          Program unavailable.
        </div>
      ) : (
        <form
          onSubmit={(e) => void onSave(e)}
          className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
            Program details
          </h2>

          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Slug
              </span>
              <input
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }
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
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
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
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Summary (optional)
              </span>
              <textarea
                value={form.summary}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, summary: e.target.value }))
                }
                className="mt-1 min-h-[90px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              />
            </label>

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
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, format: e.target.value }))
                }
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Outcomes (one per line)
              </span>
              <textarea
                value={form.outcomes_text}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, outcomes_text: e.target.value }))
                }
                className="mt-1 min-h-[110px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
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
                className="mt-1 min-h-[110px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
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
                className="mt-1 min-h-[110px] w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Upcoming
              </span>
              <div className="mt-1 flex items-center gap-3">
                <input
                  id="is_upcoming"
                  type="checkbox"
                  checked={form.is_upcoming}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, is_upcoming: e.target.checked }))
                  }
                  className="h-4 w-4"
                />
                <label
                  htmlFor="is_upcoming"
                  className="text-sm text-gray-700 dark:text-gray-200"
                >
                  Mark as upcoming
                </label>
              </div>
            </label>

            {form.is_upcoming ? (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    City (optional)
                  </span>
                  <input
                    value={form.upcoming_city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_city: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Venue (optional)
                  </span>
                  <input
                    value={form.upcoming_venue}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_venue: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Starts on (optional)
                  </span>
                  <input
                    type="date"
                    value={form.upcoming_starts_on}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_starts_on: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Ends on (optional)
                  </span>
                  <input
                    type="date"
                    value={form.upcoming_ends_on}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_ends_on: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Fee text (optional)
                  </span>
                  <input
                    value={form.upcoming_fee_text}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, upcoming_fee_text: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-100"
                  />
                </label>
              </>
            ) : null}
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
