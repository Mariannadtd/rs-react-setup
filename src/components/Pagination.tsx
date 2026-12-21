import { useSearchParams } from 'react-router';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  function changePage(nextPage: number) {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.set('page', String(nextPage));
    setSearchParams(nextParams);
  }

  return (
    <div className="pagination" aria-label="Pagination">
      <button
        className="pagination-button"
        type="button"
        disabled={currentPage <= 1}
        onClick={() => changePage(currentPage - 1)}
      >
        Previous
      </button>

      <span className="page-number">
        Page {currentPage} of {totalPages}
      </span>

      <button
        className="pagination-button"
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => changePage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
