import HeaderPrivasi from "@/components/ui/headerPrviasi";

export default function Page() {
  return (
    <main className="p-4">
      <HeaderPrivasi />
      <div className="p-4 flex flex-col gap-5 max-w-200">
        <h2 className="font-medium text-xl">
          2. Syarat & Ketentuan (Terms & Conditions)
        </h2>

        <p>
          Dengan mengunduh atau menggunakan JudolScan, Anda secara otomatis
          menyetujui ketentuan berikut:
        </p>

        <h3 className="font-medium text-md">A. Penggunaan Layanan</h3>

        <div className="flex flex-col gap-3">
          <li className="ms-6">
            JudolScan adalah alat bantu untuk mengidentifikasi potensi situs
            judi online berdasarkan database yang kami miliki.
          </li>
          <li className="ms-6">
            Aplikasi ini ditujukan untuk penggunaan pribadi dan non-komersial.
          </li>
        </div>

        <h3 className="font-medium text-md">B. Batasan Tanggung Jawab</h3>

        <div className="flex flex-col gap-3">
          <li className="ms-6">
            <b>Akurasi:</b> Meskipun kami berusaha memberikan hasil yang akurat,
            kami tidak menjamin 100% bahwa setiap hasil pemindaian benar. Situs
            judi online sering berganti domain dengan cepat.
          </li>
          <li className="ms-6">
            <b>Keputusan Pengguna:</b>Segala keputusan yang diambil pengguna
            setelah melihat hasil pemindaian adalah tanggung jawab penuh
            pengguna. Kami tidak bertanggung jawab atas kerugian yang timbul
            dari penggunaan atau ketidakmampuan menggunakan aplikasi ini.
          </li>
        </div>

        <h3 className="font-medium text-md">C. Konten Pihak Ketiga</h3>

        <p className="flex flex-col gap-3">
          Aplikasi ini memindai URL menuju situs pihak ketiga. Kami tidak
          memiliki kontrol atas konten, kebijakan privasi, atau praktik dari
          situs-situs tersebut.
        </p>

        <h3 className="font-medium text-md">D. Perubahan Layanan</h3>

        <p className="flex flex-col gap-3">
          Kami berhak mengubah, menghentikan, atau membatasi fitur tertentu
          dalam aplikasi tanpa pemberitahuan sebelumnya untuk alasan
          pemeliharaan atau pembaruan keamanan.
        </p>

        <h3 className="font-medium text-md">E. Hukum yang Berlaku</h3>

        <p className="flex flex-col gap-3">
          Syarat dan ketentuan ini diatur oleh hukum yang berlaku di Republik
          Indonesia.
        </p>
      </div>
    </main>
  );
}
