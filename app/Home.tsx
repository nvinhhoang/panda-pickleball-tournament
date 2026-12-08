import Image from "next/image";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <div className="bg-purple-800 text-white p-8 shadow-lg">

      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-5">
        <Image
          src="/Logo-panda.jpg"
          alt="Panda Pickleball Club logo"
          width={112}
          height={112}
          priority
          className="h-24 w-24 shrink-0 rounded-full object-cover sm:h-28 sm:w-28" />

        <div>
          <h1 className="text-3xl font-bold sm:text-5xl">
            🏆 PANDA & FRIENDS MINI GAME
          </h1>

          <p className="mt-2">
            Pickleball Tournament Dashboard
          </p>
        </div>
      </div>
    </div>

    ,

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

    ,

    <div className="p-6">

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
                Thắng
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

          </tbody>

        </table>

      </div>

    </div>);

  main >
    ;
  ;
}
