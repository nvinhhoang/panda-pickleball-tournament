import Image from "next/image";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">

      {/* Banner */}

      <div className="bg-gradient-to-r from-purple-900 to-indigo-700 text-white p-8">

  <div className="max-w-7xl mx-auto flex items-center gap-6">

    <Image
      src="/logo-panda.jpg"
      alt="Panda Pickleball Club"
      width={100}
      height={100}
      className="rounded-full bg-white p-1"
    />

    <div>

      <h1 className="text-5xl font-bold">
        🏆 PANDA & FRIENDS MINI GAME
      </h1>

      <p className="mt-3 text-xl">
        Pickleball Tournament Dashboard
      </p>

    </div>

  </div>

</div>

      {/* KPI */}

      <div className="max-w-7xl mx-auto p-6">

        <div className="grid md:grid-cols-4 gap-4">

          <div className="bg-white rounded-xl shadow p-6">
            <p>Tổng VĐV</p>
            <h2 className="text-4xl font-bold">
              32
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p>Tổng Đội</p>
            <h2 className="text-4xl font-bold">
              16
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p>Trận Vòng Bảng</p>
            <h2 className="text-4xl font-bold">
              24
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p>Knockout</p>
            <h2 className="text-4xl font-bold">
              13
            </h2>
          </div>

        </div>

      </div>

      {/* BXH */}

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-2xl font-bold mb-4">
            BXH Toàn Giải
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-2">
                  Hạng
                </th>

                <th className="text-left p-2">
                  Đội
                </th>

                <th className="text-left p-2">
                  Trận thắng
                </th>

              </tr>

            </thead>

            <tbody>

              <tr>
                <td className="p-2">1</td>
                <td className="p-2">A1</td>
                <td className="p-2">0</td>
              </tr>

              <tr>
                <td className="p-2">2</td>
                <td className="p-2">A2</td>
                <td className="p-2">0</td>
              </tr>

              <tr>
                <td className="p-2">3</td>
                <td className="p-2">A3</td>
                <td className="p-2">0</td>
              </tr>

              <tr>
                <td className="p-2">4</td>
                <td className="p-2">A4</td>
                <td className="p-2">0</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}