const Loading = () => {
  return (
    <section
      aria-label="Loading"
      className="mx-auto max-w-7xl px-4 pt-44 pb-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl animate-pulse text-center">
        <div className="mx-auto h-4 w-40 rounded-full bg-gray-300" />
        <div className="mx-auto mt-6 h-10 w-full max-w-xl rounded-2xl bg-gray-300" />
        <div className="mx-auto mt-3 h-10 w-2/3 rounded-2xl bg-gray-300" />
        <div className="mx-auto mt-6 h-4 w-full max-w-lg rounded-full bg-gray-300" />
        <div className="mx-auto mt-2 h-4 w-3/4 max-w-md rounded-full bg-gray-300" />
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-3xl border border-border bg-card p-6"
          >
            <div className="h-44 rounded-2xl bg-gray-300" />
            <div className="mt-5 h-5 w-2/3 rounded-full bg-gray-300" />
            <div className="mt-3 h-4 w-full rounded-full bg-gray-300" />
            <div className="mt-2 h-4 w-5/6 rounded-full bg-gray-300" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Loading;
