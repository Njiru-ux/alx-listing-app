import Head from "next/head";
import Image from "next/image";
import { PROPERTIES } from "@/constants";
import { Property } from "@/interfaces";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";

export default function Home() {
  return (
    <>
      <Head>
        <title>ALX Listing App</title>
        <meta name="description" content="Simple listings using the Pages Router" />
      </Head>

      <main className="min-h-screen bg-gray-50">
        <section className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-8">
            <Image src="/assets/logo.png" alt="Logo" width={40} height={40} />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Available Properties
            </h1>
            <div className="ml-auto">
              <Button label="Create Listing" onClick={() => alert("stub")} />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTIES.map((p: Property) => (
              <Card key={p.id} property={p} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
