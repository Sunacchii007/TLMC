"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Badge from "@/components/ui/badge/Badge";
import { Modal } from "@/components/ui/modal";
import {
  ContactMessage,
  deleteContactMessage,
  fetchContactMessages,
  markContactMessageRead,
  markContactMessageUnread,
} from "@/lib/adminApi";
import {
  CheckLineIcon,
  EnvelopeIcon,
  EyeIcon,
  TrashBinIcon,
} from "@/icons/index";

const CONTACT_MESSAGES_CHANGED = "contact-messages-changed";

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

function initials(first?: string, last?: string) {
  const a = (first || "").trim().slice(0, 1).toUpperCase();
  const b = (last || "").trim().slice(0, 1).toUpperCase();
  return `${a}${b}`.trim() || "?";
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markingId, setMarkingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchContactMessages();
      const next = Array.isArray(data) ? data : [];
      setMessages(next);
      return next;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load messages");
      return [] as ContactMessage[];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();

    const intervalId = window.setInterval(() => void load(), 30000);
    return () => window.clearInterval(intervalId);
  }, [load]);

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.is_read).length,
    [messages]
  );

  const onMarkRead = async (m: ContactMessage) => {
    if (m.is_read) return;

    setMarkingId(m.id);
    setError(null);
    try {
      await markContactMessageRead(m.id);
      window.dispatchEvent(new Event(CONTACT_MESSAGES_CHANGED));
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to mark as read");
    } finally {
      setMarkingId(null);
    }
  };

  const onMarkUnread = async (m: ContactMessage) => {
    if (!m.is_read) return;

    setMarkingId(m.id);
    setError(null);
    try {
      await markContactMessageUnread(m.id);
      window.dispatchEvent(new Event(CONTACT_MESSAGES_CHANGED));
      const next = await load();
      const updated = next.find((x) => x.id === m.id);
      if (updated && selected?.id === m.id) {
        setSelected(updated);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to mark as unread");
    } finally {
      setMarkingId(null);
    }
  };

  const onDelete = async (m: ContactMessage) => {
    const ok = window.confirm(
      `Delete message from ${m.first_name} ${m.last_name}? This cannot be undone.`
    );
    if (!ok) return;

    setDeletingId(m.id);
    setError(null);
    try {
      await deleteContactMessage(m.id);
      window.dispatchEvent(new Event(CONTACT_MESSAGES_CHANGED));

      if (selected?.id === m.id) {
        closeModal();
      }

      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete message");
    } finally {
      setDeletingId(null);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelected(null);
  };

  const openMessage = async (m: ContactMessage) => {
    setSelected(m);
    setIsModalOpen(true);

    if (m.is_read) return;

    setMarkingId(m.id);
    setError(null);
    try {
      await markContactMessageRead(m.id);
      window.dispatchEvent(new Event(CONTACT_MESSAGES_CHANGED));
      const next = await load();
      const updated = next.find((x) => x.id === m.id);
      if (updated) {
        setSelected(updated);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to mark as read");
    } finally {
      setMarkingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            Messages
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Contact form submissions ({unreadCount} unread)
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

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead className="bg-gray-50 dark:bg-white/[0.03]">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Budget
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Country
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Received
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Details
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Status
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
                    colSpan={8}
                  >
                    Loading...
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td
                    className="px-4 py-6 text-sm text-gray-600 dark:text-gray-300"
                    colSpan={8}
                  >
                    No messages found.
                  </td>
                </tr>
              ) : (
                messages.map((m) => (
                  <tr
                    key={m.id}
                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-white/[0.03]"
                    onClick={() => void openMessage(m)}
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                      <div className="flex flex-col">
                        <span>
                          {m.first_name} {m.last_name}
                        </span>
                        {m.company ? (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {m.company}
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {m.email}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {m.budget}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {m.country}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      {formatDate(m.created_at)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
                      <div className="max-w-[520px] truncate" title={m.details}>
                        {m.details}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {m.is_read ? (
                        <Badge color="success" variant="light" size="sm">
                          Read
                        </Badge>
                      ) : (
                        <Badge color="warning" variant="light" size="sm">
                          Unread
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-sm">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          title="Open"
                          aria-label="Open"
                          onClick={(e) => {
                            e.stopPropagation();
                            void openMessage(m);
                          }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>

                        {m.is_read ? (
                          <button
                            type="button"
                            title="Mark unread"
                            aria-label="Mark unread"
                            onClick={(e) => {
                              e.stopPropagation();
                              void onMarkUnread(m);
                            }}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-60 dark:text-gray-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                          >
                            <EnvelopeIcon className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            title="Mark read"
                            aria-label="Mark read"
                            onClick={(e) => {
                              e.stopPropagation();
                              void onMarkRead(m);
                            }}
                            disabled={markingId === m.id}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-60 dark:text-gray-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                          >
                            <CheckLineIcon className="h-4 w-4" />
                          </button>
                        )}

                        <button
                          type="button"
                          title="Delete"
                          aria-label="Delete"
                          onClick={(e) => {
                            e.stopPropagation();
                            void onDelete(m);
                          }}
                          disabled={deletingId === m.id}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900 disabled:opacity-60 dark:text-gray-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                        >
                          <TrashBinIcon className="h-4 w-4" />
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

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        className="max-w-3xl m-4"
        backdropClassName="fixed inset-0 h-full w-full bg-transparent backdrop-blur-xl"
      >
        <div className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                {initials(selected?.first_name, selected?.last_name)}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selected?.first_name} {selected?.last_name}
                </h2>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
                  <span>{selected?.email}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Received {formatDate(selected?.created_at)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selected?.is_read ? (
                <Badge color="success" variant="light" size="sm">
                  Read
                </Badge>
              ) : (
                <Badge color="warning" variant="light" size="sm">
                  Unread
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Contact
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-gray-500 dark:text-gray-400">Company</div>
                  <div className="text-right text-gray-900 dark:text-white">
                    {selected?.company || "—"}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-gray-500 dark:text-gray-400">Country</div>
                  <div className="text-right text-gray-900 dark:text-white">
                    {selected?.country || "—"}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Meta
              </div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-gray-500 dark:text-gray-400">Budget</div>
                  <div className="text-right text-gray-900 dark:text-white">
                    {selected?.budget || "—"}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-gray-500 dark:text-gray-400">Marketing opt-in</div>
                  <div className="text-right text-gray-900 dark:text-white">
                    {selected?.marketing_opt_in ? "Yes" : "No"}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-gray-500 dark:text-gray-400">Read at</div>
                  <div className="text-right text-gray-900 dark:text-white">
                    {selected?.read_at ? formatDate(selected.read_at) : "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Message
            </div>
            <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-gray-900 dark:text-white">
              {selected?.details || ""}
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-2">
            {!selected?.is_read ? (
              <button
                type="button"
                onClick={() => (selected ? void onMarkRead(selected) : undefined)}
                disabled={!selected || markingId === selected?.id}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/[0.03]"
              >
                {markingId === selected?.id ? "Saving..." : "Mark as read"}
              </button>
            ) : null}

            <button
              type="button"
              onClick={closeModal}
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
