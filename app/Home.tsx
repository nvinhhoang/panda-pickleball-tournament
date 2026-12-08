import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-purple-900 to-indigo-700 text-white p-8 shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center gap-5">
          <Image
            src="/Logo-panda.jpg"
            alt="Panda Pickleball Club"
            width={100}
            height={100}
            className="rounded-full bg-white p-1"
          />

          <div>
            <h1 className="text-5xl font-bold">
              🏆 PANDA & FRIENDS MINI GAME
            </h1>

            <p className="mt-2">
              Pickleball Tournament Dashboard
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 p-6">
        <div className="bg-white rounded-xl p-6 shadow">
          <h3>Tổng VĐV</h3>
          <div className="text-3xl font-bold">32</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h3>Tổng Đội</h3>
          <div className="text-3xl font-bold">16</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h3>Vòng Bảng</h3>
          <div className="text-3xl font-bold">24</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow">
          <h3>Knockout</h3>
          <div className="text-3xl font-bold">13</div>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="mb-4 text-2xl font-bold">
            BXH Toàn Giải
          </h2>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">Hạng</th>
                <th className="p-2 text-left">Đội</th>
                <th className="p-2 text-left">Thắng</th>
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
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}