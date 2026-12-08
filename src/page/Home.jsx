import Layout from "../components/Layout";
import CardInfo from "../components/Card/CardInfo";
import Table from "../components/Table/Table";
import Pagination from "../components/Pagination/Pagination";
import { Hand } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      <div className="bg-background min-h-full w-full px-4 sm:px-6 py-5 flex flex-col">
        <h1 className="text-2xl sm:text-3xl font-bold mb-5 flex items-center gap-2.5 text-foreground">
          Hallo, <span className="text-primary inline-flex items-center gap-2">Herdiyana <Hand className="w-6 h-6 sm:w-7 sm:h-7" /></span>
        </h1>

        <div className="flex-1 flex flex-col">
          <div className="space-y-6 flex-1 overflow-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 1, 1, 1].map((x, y) => (
                <CardInfo
                  key={y}
                  percent="+20%"
                  saldo="1.500.000"
                  title="Revenue"
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="icon icon-tabler icons-tabler-filled icon-tabler-coin"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336zm-5 2.66a1 1 0 0 0 -1 1a3 3 0 1 0 0 6v2a1.024 1.024 0 0 1 -.866 -.398l-.068 -.101a1 1 0 0 0 -1.732 .998a3 3 0 0 0 2.505 1.5h.161a1 1 0 0 0 .883 .994l.117 .007a1 1 0 0 0 1 -1l.176 -.005a3 3 0 0 0 -.176 -5.995v-2c.358 -.012 .671 .14 .866 .398l.068 .101a1 1 0 0 0 1.732 -.998a3 3 0 0 0 -2.505 -1.501h-.161a1 1 0 0 0 -1 -1zm1 7a1 1 0 0 1 0 2v-2zm-2 -4v2a1 1 0 0 1 0 -2z" />
                    </svg>
                  }
                />
              ))}
            </div>

            <Table data={[{ Order: "burger" }]} />
          </div>

          {/* <div className="mt-4 flex justify-start">
            <Pagination />
          </div> */}
        </div>
      </div>
    </Layout>
  );
}
