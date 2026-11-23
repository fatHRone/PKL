
import Link from "next/link";

const featuredTopics = [
  {
    title: "Stoisisme",
    description:
      "Memahami kendali, penilaian, dan cara menghadapi keadaan.",
    slug: "stoisisme",
  },
  {
    title: "Eksistensialisme",
    description:
      "Mengeksplorasi kebebasan, pilihan, dan makna kehidupan.",
    slug: "eksistensialisme",
  },
  {
    title: "Etika",
    description:
      "Mempelajari pertimbangan moral dalam kehidupan sehari-hari.",
    slug: "etika",
  },
];

export default function HomePage() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#777d67]">
            RUANG UNTUK BERPIKIR
          </p>

          <h1 className="mt-6 text-5xl font-medium leading-tight tracking-tight md:text-6xl">
            Memahami kehidupan,
            dimulai dari sebuah pertanyaan.
          </h1>

          <p className="mt-6 max-w-lg leading-8 text-[#66685e]">
            Ruang Nalar adalah tempat belajar filsafat
            melalui persoalan kehidupan sehari-hari.
            Belajar memahami gagasan, pilihan, dan
            sudut pandang yang berbeda.
          </p>

          <Link
            href="/belajar"
            className="mt-8 inline-block rounded-full bg-[#242720] px-7 py-4 text-sm text-white hover:bg-[#41463b]"
          >
            Mulai belajar →
          </Link>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-[#e6e5da] p-8">
          <div className="max-w-sm">
            <p className="text-sm text-[#777d67]">
              SEBUAH PERTANYAAN
            </p>

            <p className="mt-5 text-3xl font-medium leading-snug md:text-4xl">
              Apa yang masih bisa kita pilih ketika keadaan
              tidak berjalan sesuai harapan?
            </p>
          </div>
        </div>

      </section>

      {/* INTRODUCTION */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#777d67]">
            TENTANG RUANG NALAR
          </p>

          <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-snug md:text-4xl">
            Filsafat bukan sekadar teori,
            tetapi cara memahami pertanyaan kehidupan.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-[#66685e]">
            Kami menghadirkan pembelajaran yang sederhana,
            terstruktur, dan dekat dengan kehidupan
            sehari-hari agar gagasan filosofis lebih mudah
            dipelajari.
          </p>
        </div>
      </section>

      {/* TOPICS */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#777d67]">
          JALUR PEMBELAJARAN
        </p>

        <h2 className="mt-4 text-3xl font-medium md:text-4xl">
          Jelajahi dunia filsafat.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredTopics.map((topic, index) => (
            <article
              key={topic.slug}
              className="rounded-2xl border border-[#deded5] bg-white p-7"
            >
              <p className="text-sm text-[#777d67]">
                TOPIK 0{index + 1}
              </p>

              <h3 className="mt-6 text-2xl font-medium">
                {topic.title}
              </h3>

              <p className="mt-4 leading-7 text-[#66685e]">
                {topic.description}
              </p>

              <Link
                href={`/topik/${topic.slug}`}
                className="mt-7 inline-block text-sm font-medium"
              >
                Pelajari topik →
              </Link>
            </article>
          ))}
        </div>

        <Link
          href="/belajar"
          className="mt-9 inline-block text-sm font-semibold underline underline-offset-4"
        >
          Lihat semua materi
        </Link>
      </section>

      {/* RESPONSIBLE EDUCATION */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-[#deded5] bg-[#eeede5] p-8">
          <h2 className="text-xl font-medium">
            Belajar dan merefleksikan kehidupan
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#66685e]">
            Ruang Nalar adalah platform edukasi filsafat,
            bukan layanan diagnosis atau pengganti
            dukungan profesional.
          </p>
        </div>
      </section>

    </div>
  );
}
