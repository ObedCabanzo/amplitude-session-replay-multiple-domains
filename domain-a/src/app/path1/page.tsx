export default function Page() {
    const pageNumber = 1;
    const domains = {
        a: {
            name: "Domain A",
            url: "http://localhost:3000",
        },
        b: {
            name: "Domain B",
            url: "http://localhost:3001",
        },
    };
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="font-sans text-3xl font-bold text-center md:text-start">
          Welcome to Path {pageNumber} from {domains.a.name}
        </h1>

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="tracking-[-.01em]">
            This is the path {pageNumber} from {domains.a.name}. You can navigate to the following
            paths to see different pages:
            <ul className="list-disc list-inside mt-2">
              {
                [1, 2, 3].map((num) => {
                    if (num === pageNumber) return null;
                    return (
                        <li key={num}>
                            <a className="underline" href={`/path${num}`}>
                                /path{num}
                            </a>
                        </li>
                    );
                })
              }
            </ul>
          </li>
          <li className="mt-2 tracking-[-.01em]">
            To explore the second domain {domains.b.name}, please visit{" "}
            <a className="underline" href={domains.b.url}>
              {domains.b.url}
            </a>
            . Make sure {domains.b.name} is running on port 3001.
          </li>

          <li className="mt-2 tracking-[-.01em]">
            This project is configured to support Amplitude Session Replay
            across multiple domains. Ensure that both domains are properly set
            up to utilize this feature.
          </li>
          <li className="mt-2 tracking-[-.01em]">Happy coding!</li>
        </ol>
      </main>
    </div>
  );
}
