"use client";

import { useState } from "react";

export default function Home() {
  const [memory, setMemory] = useState("");
  const [memories, setMemories] = useState<
    { text: string; cid: string }[]
  >([]);

  function saveMemory() {
    if (!memory.trim()) return;

    const cid =
      "bafy" + Math.random().toString(36).substring(2, 18);

    setMemories([
      {
        text: memory,
        cid,
      },
      ...memories,
    ]);

    setMemory("");
  }

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold text-center">
          🧠 MemoryOS Genesis
        </h1>

        <p className="text-center text-gray-400 mt-3">
          The Permanent Memory Layer for AI powered by Filecoin
        </p>

        <div className="mt-10 bg-zinc-900 rounded-xl p-6">

          <h2 className="text-2xl font-bold">
            Store a Memory
          </h2>

          <textarea
            className="w-full mt-4 rounded-lg bg-black border border-zinc-700 p-4"
            rows={5}
            placeholder="Example: Remember that my favourite blockchain is Filecoin..."
            value={memory}
            onChange={(e) => setMemory(e.target.value)}
          />

          <button
            onClick={saveMemory}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 rounded-lg p-4 font-bold"
          >
            Save Memory to Filecoin
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <div className="bg-zinc-900 rounded-xl p-5">
            <h3 className="text-xl font-bold">
              Memories Stored
            </h3>

            <p className="text-4xl mt-3">
              {memories.length}
            </p>
          </div>

          <div className="bg-zinc-900 rounded-xl p-5">
            <h3 className="text-xl font-bold">
              Storage
            </h3>

            <p className="text-green-400 mt-3">
              Filecoin Ready
            </p>
          </div>

        </div>

        <div className="mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Stored Memories
          </h2>

          {memories.length === 0 && (
            <p className="text-gray-500">
              No memories stored yet.
            </p>
          )}

          {memories.map((item, index) => (

            <div
              key={index}
              className="bg-zinc-900 rounded-xl p-5 mb-4"
            >

              <p>{item.text}</p>

              <p className="mt-4 text-green-400">
                Filecoin CID
              </p>

              <code className="text-blue-300 break-all">
                {item.cid}
              </code>

              <p className="mt-3 text-sm text-gray-500">
                ✅ Successfully stored (Prototype)
              </p>

            </div>

          ))}

        </div>

      </div>
    </main>
  );
}
