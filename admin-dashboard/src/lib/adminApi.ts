export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

const TOKEN_KEY = "admin_auth_token";
const USER_KEY = "admin_auth_user";

export type AdminUser = {
  id: number;
  role: "admin" | "client" | string;
  first_name: string;
  last_name: string;
  email: string;
  country: string;
  programs_chosen?: string[] | null;
  created_at?: string;
  updated_at?: string;
};

export type Program = {
  id: number;
  slug: string;
  title: string;
  category: string;
  image?: string | null;
  summary?: string | null;
  audience?: string | null;
  duration?: string | null;
  format?: string | null;
  outcomes?: string[] | null;
  curriculum?: string[] | null;
  delivery?: string[] | null;
  is_upcoming?: boolean;
  upcoming_city?: string | null;
  upcoming_venue?: string | null;
  upcoming_starts_on?: string | null;
  upcoming_ends_on?: string | null;
  upcoming_fee_text?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type Result = {
  id: number;
  slug: string;
  title: string;
  description: string;
  image?: string | null;
  created_by?: number | null;
  created_at?: string;
  updated_at?: string;
};

export type ProgramUpsertInput = Partial<
  Omit<Program, "id" | "created_at" | "updated_at">
> & {
  image_file?: File | null;
};

export type ResultUpsertInput = Partial<
  Omit<Result, "id" | "created_at" | "updated_at" | "created_by">
> & {
  image_file?: File | null;
};

export type ContactMessage = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  company?: string | null;
  budget: string;
  country: string;
  details: string;
  marketing_opt_in: boolean;
  is_read: boolean;
  read_at?: string | null;
  created_at?: string;
  updated_at?: string;
};

export type BriefingRegistration = {
  id: number;
  reference_code: string;
  program_slug?: string | null;
  seminar_title: string;
  city: string;
  starts_on: string;
  ends_on: string;
  fee_text: string;
  attendees_count: number;
  status: string;
  attendees?:
    | Array<{
        prefix: string;
        first_name: string;
        last_name: string;
        position: string;
      }>
    | null;
  billing?: Record<string, unknown> | null;
  terms_accepted: boolean;
  completed_at?: string | null;
  created_at?: string;
  updated_at?: string;
  user?: Pick<AdminUser, "id" | "role" | "first_name" | "last_name" | "email" | "country"> | null;
};

function safeJsonParse(value: string | null) {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getAdminUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  return safeJsonParse(localStorage.getItem(USER_KEY)) as AdminUser | null;
}

export function persistAdminAuth(data: {
  access_token?: string;
  user?: AdminUser;
}) {
  if (typeof window === "undefined") return;

  if (data.access_token) {
    localStorage.setItem(TOKEN_KEY, data.access_token);
  }

  if (data.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  }

  window.dispatchEvent(new Event("admin-auth-changed"));
}

export function clearAdminAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("admin-auth-changed"));
}

async function request<T>(
  path: string,
  {
    method = "GET",
    token,
    body,
  }: { method?: string; token?: string | null; body?: unknown } = {}
): Promise<T> {
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      ...(!isFormData ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: isFormData ? (body as FormData) : JSON.stringify(body) } : {}),
  });

  const text = await response.text();
  let data: unknown = {};
  if (text) {
    try {
      data = JSON.parse(text) as unknown;
    } catch {
      data = {};
    }
  }

  if (!response.ok) {
    const message = (data as any)?.message || "Request failed";
    throw new Error(message);
  }

  return data as T;
}

function appendIfDefined(form: FormData, key: string, value: unknown) {
  if (value === undefined) return;
  if (value === null) return;

  form.append(key, String(value));
}

function appendStringArray(
  form: FormData,
  key: string,
  values: string[] | null | undefined
) {
  if (!values || values.length === 0) return;
  for (const item of values) {
    form.append(`${key}[]`, item);
  }
}

function programToFormData(input: ProgramUpsertInput, methodOverride?: "PUT") {
  const form = new FormData();
  if (methodOverride) form.append("_method", methodOverride);

  appendIfDefined(form, "slug", input.slug);
  appendIfDefined(form, "title", input.title);
  appendIfDefined(form, "category", input.category);
  appendIfDefined(form, "image", input.image);
  appendIfDefined(form, "summary", input.summary);
  appendIfDefined(form, "audience", input.audience);
  appendIfDefined(form, "duration", input.duration);
  appendIfDefined(form, "format", input.format);
  appendStringArray(form, "outcomes", input.outcomes ?? undefined);
  appendStringArray(form, "curriculum", input.curriculum ?? undefined);
  appendStringArray(form, "delivery", input.delivery ?? undefined);

  appendIfDefined(form, "is_upcoming", input.is_upcoming ? 1 : 0);
  appendIfDefined(form, "upcoming_city", input.upcoming_city);
  appendIfDefined(form, "upcoming_venue", input.upcoming_venue);
  appendIfDefined(form, "upcoming_starts_on", input.upcoming_starts_on);
  appendIfDefined(form, "upcoming_ends_on", input.upcoming_ends_on);
  appendIfDefined(form, "upcoming_fee_text", input.upcoming_fee_text);

  if (input.image_file instanceof File) {
    form.append("image_file", input.image_file);
  }

  return form;
}

function resultToFormData(input: ResultUpsertInput, methodOverride?: "PUT") {
  const form = new FormData();
  if (methodOverride) form.append("_method", methodOverride);

  appendIfDefined(form, "slug", input.slug);
  appendIfDefined(form, "title", input.title);
  appendIfDefined(form, "description", input.description);
  appendIfDefined(form, "image", input.image);

  if (input.image_file instanceof File) {
    form.append("image_file", input.image_file);
  }

  return form;
}

export async function adminLogin(credentials: {
  email: string;
  password: string;
}) {
  const data = await request<{ access_token: string; user: AdminUser }>(
    "/auth/login",
    {
      method: "POST",
      body: credentials,
    }
  );

  persistAdminAuth(data);
  return data;
}

export async function adminLogout() {
  const token = getAdminToken();
  if (token) {
    await request("/auth/logout", {
      method: "POST",
      token,
      body: {},
    }).catch(() => {});
  }

  clearAdminAuth();
}

export async function fetchAdminMe() {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  const user = await request<AdminUser>("/auth/me", { method: "GET", token });
  persistAdminAuth({ access_token: token, user });
  return user;
}

export async function fetchUsers() {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");
  return request<AdminUser[]>("/admin/users", { method: "GET", token });
}

export async function fetchUser(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");
  return request<AdminUser>(`/admin/users/${id}`, { method: "GET", token });
}

export async function updateUser(id: number, payload: Partial<AdminUser> & { password?: string; password_confirmation?: string }) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<AdminUser>(`/admin/users/${id}`, {
    method: "PUT",
    token,
    body: payload,
  });
}

export async function deleteUser(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<{ message: string }>(`/admin/users/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function fetchPrograms() {
  return request<Program[]>("/programs", { method: "GET" });
}

export async function createProgram(payload: ProgramUpsertInput) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  if (payload.image_file instanceof File) {
    return request<Program>("/programs", {
      method: "POST",
      token,
      body: programToFormData(payload),
    });
  }

  return request<Program>("/programs", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function updateProgram(id: number, payload: ProgramUpsertInput) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  if (payload.image_file instanceof File) {
    return request<Program>(`/programs/${id}`, {
      method: "POST",
      token,
      body: programToFormData(payload, "PUT"),
    });
  }

  return request<Program>(`/programs/${id}`, {
    method: "PUT",
    token,
    body: payload,
  });
}

export async function deleteProgram(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<{ message: string }>(`/programs/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function fetchResults() {
  return request<Result[]>("/results", { method: "GET" });
}

export async function fetchResultBySlug(slug: string) {
  return request<Result>(`/results/${encodeURIComponent(slug)}`, { method: "GET" });
}

export async function createResult(payload: ResultUpsertInput) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  if (payload.image_file instanceof File) {
    return request<Result>("/results", {
      method: "POST",
      token,
      body: resultToFormData(payload),
    });
  }

  return request<Result>("/results", {
    method: "POST",
    token,
    body: payload,
  });
}

export async function updateResult(id: number, payload: ResultUpsertInput) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  if (payload.image_file instanceof File) {
    return request<Result>(`/results/${id}`, {
      method: "POST",
      token,
      body: resultToFormData(payload, "PUT"),
    });
  }

  return request<Result>(`/results/${id}`, {
    method: "PUT",
    token,
    body: payload,
  });
}

export async function deleteResult(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<{ message: string }>(`/results/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function fetchContactMessages(params?: {
  unread?: boolean;
  limit?: number;
}) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  const search = new URLSearchParams();
  if (params?.unread) search.set("unread", "1");
  if (typeof params?.limit === "number") search.set("limit", String(params.limit));

  const qs = search.toString();

  return request<ContactMessage[]>(
    `/admin/contact-messages${qs ? `?${qs}` : ""}`,
    {
      method: "GET",
      token,
    }
  );
}

export async function fetchUnreadContactMessageCount() {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<{ unread: number }>("/admin/contact-messages/unread-count", {
    method: "GET",
    token,
  });
}

export async function markContactMessageRead(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<ContactMessage>(`/admin/contact-messages/${id}/read`, {
    method: "PUT",
    token,
    body: {},
  });
}

export async function markContactMessageUnread(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<ContactMessage>(`/admin/contact-messages/${id}/unread`, {
    method: "PUT",
    token,
    body: {},
  });
}

export async function deleteContactMessage(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<{ message: string }>(`/admin/contact-messages/${id}`, {
    method: "DELETE",
    token,
  });
}

export async function fetchBriefingRegistrations(params?: { limit?: number }) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  const search = new URLSearchParams();
  if (typeof params?.limit === "number") search.set("limit", String(params.limit));
  const qs = search.toString();

  return request<BriefingRegistration[]>(
    `/admin/briefing-registrations${qs ? `?${qs}` : ""}`,
    {
      method: "GET",
      token,
    }
  );
}

export async function fetchBriefingRegistration(id: number) {
  const token = getAdminToken();
  if (!token) throw new Error("Not authenticated");

  return request<BriefingRegistration>(`/admin/briefing-registrations/${id}`, {
    method: "GET",
    token,
  });
}
