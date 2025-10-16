import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="font-sans text-4xl font-bold text-center md:text-start">Welcome to Domain B
        </h1>

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          
          <li className="tracking-[-.01em]">
            This is the main domain (Domain B). You can navigate to the
            following paths to see different pages:
            <ul className="list-disc list-inside mt-2">
              <li>
                <a className="underline" href="/path1">/path1</a>
              </li>
              <li>
                <a className="underline" href="/path2">/path2</a>
              </li>
              <li>
                <a className="underline" href="/path3">/path3</a>
              </li>
            </ul>
          </li>
          <li className="mt-2 tracking-[-.01em]">
            To explore the main domain (Domain A), please visit{" "}
            <a className="underline" href="http://localhost:3000">
              http://localhost:3000
            </a>
            . Make sure Domain A is running on port 3000.
          </li>
          
          <li className="mt-2 tracking-[-.01em]">
            This project is configured to support Amplitude Session Replay
            across multiple domains. Ensure that both domains are properly set
            up to utilize this feature.
          </li>
          <li className="mt-2 tracking-[-.01em]">
            Happy coding!
          </li>
        </ol>

        
      </main>
      
    </div>
  );
}
