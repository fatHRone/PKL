"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import {
  createLessonAction,
  type CreateLessonState,
} from "@/app/admin/materi/tambah/actions";

import {
  updateLessonAction,
} from "@/app/admin/materi/actions";

import type { AdminTopic } from "@/types/admin-topic";
import type { AdminLesson } from "@/types/admin-lesson";

type LessonFormProps = {
  topics: AdminTopic[];
  initialData?: AdminLesson;
};

const initialState: CreateLessonState = {};

function generateSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Mengubah konten JSON dari database menjadi teks untuk textarea.
function getInitialContent(content?: string): string {
  if (!content) return "";

  try {
    const parsed: unknown = JSON.parse(content);

    if (
      Array.isArray(parsed) &&
      parsed.every((paragraph) => typeof paragraph === "string")
    ) {
      return parsed.join("\n\n");
    }
  } catch {
    // Jika konten bukan JSON, gunakan teks aslinya.
  }

  return content;
}

export default function LessonForm({
  topics,
  initialData,
}: LessonFormProps) {
  const isEditMode = Boolean(initialData);

  // Memilih Server Action berdasarkan mode formulir.
  const action = initialData
    ? updateLessonAction.bind(null, initialData.id)
    : createLessonAction;

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(false);

  function handleTitleChange(value: string) {
    setTitle(value);

    if (!slugEdited) {
      setSlug(generateSlug(value));
    }
  }

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-medium">
          Judul Materi
        </label>

        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={150}
          value={title}
          onChange={(event) => handleTitleChange(event.target.value)}
          placeholder="Contoh: Memahami Filsafat Stoisisme"
          className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="slug" className="block text-sm font-medium">
          Slug
        </label>

        <input
          id="slug"
          name="slug"
          type="text"
          required
          maxLength={150}
          value={slug}
          onChange={(event) => {
            setSlug(generateSlug(event.target.value));
            setSlugEdited(true);
          }}
          placeholder="memahami-filsafat-stoisisme"
          className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
        />

        <p className="text-xs text-gray-500">
          Slug digunakan sebagai alamat URL materi.
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="topic_id" className="block text-sm font-medium">
          Topik Pembelajaran
        </label>

        <select
          id="topic_id"
          name="topic_id"
          required
          defaultValue={initialData?.topic_id ?? ""}
          className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
        >
          <option value="" disabled>
            Pilih topik pembelajaran
          </option>

          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.title}
              {!topic.is_published ? " (Belum diterbitkan)" : ""}
            </option>
          ))}
        </select>

        {topics.length === 0 && (
          <p className="text-sm text-amber-700">
            Belum ada topik. Buat topik terlebih dahulu sebelum
            menambahkan materi.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="summary" className="block text-sm font-medium">
          Ringkasan Materi
        </label>

        <textarea
          id="summary"
          name="summary"
          required
          maxLength={500}
          rows={3}
          defaultValue={initialData?.summary ?? ""}
          placeholder="Tuliskan gambaran singkat materi..."
          className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="content" className="block text-sm font-medium">
          Konten Materi
        </label>

        <textarea
          id="content"
          name="content"
          required
          rows={12}
          defaultValue={getInitialContent(initialData?.content)}
          placeholder={"Tuliskan paragraf pertama...\n\nTuliskan paragraf kedua..."}
          className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm leading-7 outline-none focus:border-[#777b6b]"
        />

        <p className="text-xs text-gray-500">
          Pisahkan setiap paragraf dengan satu baris kosong.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="reading_minutes"
            className="block text-sm font-medium"
          >
            Estimasi Waktu Baca (menit)
          </label>

          <input
            id="reading_minutes"
            name="reading_minutes"
            type="number"
            min={1}
            max={120}
            defaultValue={initialData?.reading_minutes ?? 5}
            required
            className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="status" className="block text-sm font-medium">
            Status Materi
          </label>

          <select
            id="status"
            name="status"
            defaultValue={initialData?.status ?? "draft"}
            className="w-full rounded-lg border border-[#deded5] bg-white px-4 py-3 text-sm outline-none focus:border-[#777b6b]"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {state.error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {state.error}
        </div>
      )}

      <div className="flex flex-wrap gap-3 border-t border-[#deded5] pt-5">
        <button
          type="submit"
          disabled={isPending || topics.length === 0}
          className="rounded-lg bg-[#242720] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3b4035] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending
            ? "Menyimpan..."
            : isEditMode
              ? "Simpan Perubahan"
              : "Simpan Materi"}
        </button>

        <Link
          href="/admin/materi"
          className="rounded-lg border border-[#deded5] px-6 py-3 text-sm font-medium transition hover:bg-gray-50"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}