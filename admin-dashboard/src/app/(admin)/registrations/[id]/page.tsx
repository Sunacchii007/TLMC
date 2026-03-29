"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Badge from "@/components/ui/badge/Badge";
import {
  BriefingRegistration,
  fetchBriefingRegistration,
} from "@/lib/adminApi";

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export default function RegistrationDetailPage() {
  const params = useParams();

  const id = useMemo(() => {
    const raw = (params as any)?.id;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }, [params]);

  const [item, setItem] = useState<BriefingRegistration | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await fetchBriefingRegistration(id);
        if (!mounted) return;
        setItem(data);
      } catch (e) {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : "Failed to load registration");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const attendees = Array.isArray(item?.attendees) ? item?.attendees ?? [] : [];
  const billing = item?.billing && typeof item.billing === "object" ? item.billing : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Registration #{id || "—"}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Reference code: <span className="font-mono">{item?.reference_code || "—"}</span>
          </p>
        </div>

        <Link
          href="/registrations"
          className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
        >
          Back
        </Link>
      </div>

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200">
          Loading...
        </div>
      ) : item ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Seminar
                </div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.seminar_title}
                </div>
                <div className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                  <div>City: {item.city}</div>
                  <div>
                    Dates: {item.starts_on} – {item.ends_on}
                  </div>
                  <div>Fee: {item.fee_text}</div>
                  <div>Attendees: {item.attendees_count}</div>
                  {item.program_slug ? <div>Program slug: {item.program_slug}</div> : null}
                </div>
              </div>

              <div className="flex flex-col items-start gap-2">
                {item.status === "completed" ? (
                  <Badge color="success" variant="light" size="sm">
                    Completed
                  </Badge>
                ) : (
                  <Badge color="warning" variant="light" size="sm">
                    {item.status || "started"}
                  </Badge>
                )}
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Created: {formatDate(item.created_at)}
                </div>
                {item.completed_at ? (
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Completed: {formatDate(item.completed_at)}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              User
            </div>
            <div className="mt-2 text-sm text-gray-700 dark:text-gray-200">
              {item.user ? (
                <div className="flex flex-col">
                  <span>
                    {item.user.first_name} {item.user.last_name} ({item.user.role})
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.user.email} · {item.user.country}
                  </span>
                </div>
              ) : (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Guest (no logged-in user attached)
                </span>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              Attendees
            </div>
            <div className="mt-3 space-y-3">
              {attendees.length === 0 ? (
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  No attendee details yet.
                </div>
              ) : (
                attendees.map((a, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-gray-200 p-4 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-200"
                  >
                    <div className="font-medium text-gray-900 dark:text-white">
                      {a.prefix} {a.first_name} {a.last_name}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {a.position}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              Billing
            </div>
            {!billing ? (
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                No billing details yet.
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-1 gap-2 text-sm text-gray-700 dark:text-gray-200">
                {Object.entries(billing).map(([key, value]) => (
                  <div key={key} className="flex gap-2">
                    <div className="w-56 shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      {key.replace(/_/g, " ")}
                    </div>
                    <div className="break-words">
                      {typeof value === "string" || typeof value === "number"
                        ? String(value)
                        : value === null
                          ? ""
                          : JSON.stringify(value)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
