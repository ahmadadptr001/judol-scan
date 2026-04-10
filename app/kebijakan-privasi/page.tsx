import HeaderPrivasi from "@/components/ui/headerPrviasi";

export default function Page() {
  return (
    <main className="p-4">
      <HeaderPrivasi />
      <div className="p-4 flex flex-col gap-5 max-w-200">
        <h2 className="font-medium text-xl">
          1. Kebijakan Privasi (Privacy Policy)
        </h2>

        <p>
          JudolScan ("kami") berkomitmen untuk melindungi privasi Anda.
          Kebijakan Privasi ini menjelaskan bagaimana kami mengelola informasi
          saat Anda menggunakan aplikasi kami.
        </p>

        <h3 className="font-medium text-md">
          A. Informasi yang Kami Kumpulkan
        </h3>

        <div className="flex flex-col gap-3">
          Kami mengutamakan privasi pengguna. Aplikasi JudolScan tidak
          mengumpulkan data pribadi seperti nama, alamat, nomor telepon, atau
          lokasi GPS Anda.
          <li className="ms-6">
            URL yang Diinput: Kami hanya memproses URL yang Anda masukkan secara
            manual atau melalui clipboard untuk diperiksa validitasnya terhadap
            database kami.
          </li>
          <li className="ms-6">
            Data Teknis: Kami mungkin mengumpulkan data non-identitas seperti
            model perangkat dan versi sistem operasi untuk tujuan optimasi
            aplikasi.
          </li>
        </div>

        <h3 className="font-medium text-md">B. Penggunaan Informasi</h3>

        <div className="flex flex-col gap-3">
          Informasi yang kami terima digunakan semata-mata untuk:
          <li className="ms-6">
            Mendeteksi dan mengidentifikasi apakah sebuah URL terindikasi
            sebagai situs judi online atau penipuan.
          </li>
          <li className="ms-6">
            Meningkatkan akurasi database pendeteksian kami.
          </li>
        </div>

        <h3 className="font-medium text-md">C. Keamanan Data</h3>

        <p className="flex flex-col gap-3">
          Kami menerapkan standar keamanan teknis untuk memastikan URL yang Anda
          pindai tidak disalahgunakan. Kami tidak membagikan riwayat pemindaian
          Anda kepada pihak ketiga manapun.
        </p>

        <h3 className="font-medium text-md">D. Perubahan Kebijakan</h3>

        <p className="flex flex-col gap-3">
          Kami dapat memperbarui kebijakan ini sewaktu-waktu. Perubahan akan
          berlaku segera setelah dipublikasikan di halaman ini.
        </p>

        <h3 className="font-medium text-md">E. Kontak Kami</h3>

        <p className="flex flex-col gap-3">
          Jika ada pertanyaan mengenai kebijakan privasi ini, hubungi kami di:
          <span>Email: ahmadadptr@gmail.com</span>
        </p>
      </div>
    </main>
  );
}
