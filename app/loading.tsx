const Loading = () => {
  return (
    <section
      aria-label="Loading"
      aria-busy="true"
      className="container-x pt-28 pb-24 lg:pb-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div
          className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-primary/20 border-t-solar"
          role="status"
          aria-label="Loading page"
        />
        <p className="font-display mt-5 text-sm font-bold tracking-[0.22em] text-primary uppercase">
          Loading
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl animate-pulse text-center">
        <div className="mx-auto h-10 w-full max-w-xl rounded-2xl bg-primary/10" />
        <div className="mx-auto mt-3 h-10 w-2/3 rounded-2xl bg-primary/10" />
        <div className="mx-auto mt-6 h-4 w-full max-w-lg rounded-full bg-sand" />
        <div className="mx-auto mt-2 h-4 w-3/4 max-w-md rounded-full bg-sand" />
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-3xl border border-border bg-card p-6"
          >
            <div className="h-44 rounded-2xl bg-primary/10" />
            <div className="mt-5 h-5 w-2/3 rounded-full bg-sand" />
            <div className="mt-3 h-4 w-full rounded-full bg-sand" />
            <div className="mt-2 h-4 w-5/6 rounded-full bg-sand" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Loading;
