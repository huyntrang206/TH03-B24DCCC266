export default function Pagination({
  total,
  perPage,
  current,
  onPage,
}: any) {
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="flex gap-2 mt-4 items-center">
      <button
        disabled={current === 1}
        onClick={() => onPage(current - 1)}
        className="border px-3 py-1 rounded"
      >
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          className={`border px-3 py-1 rounded ${
            p === current ? "bg-black text-white" : ""
          }`}
        >
          {p}
        </button>
      ))}

      <button
        disabled={current === totalPages}
        onClick={() => onPage(current + 1)}
        className="border px-3 py-1 rounded"
      >
        Next
      </button>
    </div>
  );
}
