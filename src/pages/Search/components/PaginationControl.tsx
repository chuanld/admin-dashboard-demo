import { PageNumber, PaginationContainer, ShowingInfo } from "../SearchPage.style";

interface Props {
  currentPage: number;
  onPageChange: (page: number) => void;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
  paginationRange: (number | string)[];
  showingFrom: number;
  showingTo: number;
  totalItems: number;
}

export const PaginationControls = ({
  currentPage,
  onPageChange,
  totalPages,
  hasPrev,
  hasNext,
  paginationRange,
  showingFrom,
  showingTo,
  totalItems,
}: Props) => {
  return (
    <>
      <ShowingInfo>
        Showing {showingFrom}–{showingTo} of {totalItems.toLocaleString()} ({totalPages} pages)
      </ShowingInfo>

      <PaginationContainer>
        <PageNumber
          disabled={!hasPrev}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Prev
        </PageNumber>

        {paginationRange.map((pageNumber, idx) => {
          if (pageNumber === 'DOTS') {
            return (
              <PageNumber key={idx} dots>
                ...
              </PageNumber>
            );
          }

          return (
            <PageNumber
              key={idx}
              active={pageNumber === currentPage}
              onClick={() => onPageChange(pageNumber as number)}
            >
              {pageNumber}
            </PageNumber>
          );
        })}

        <PageNumber
          disabled={!hasNext}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </PageNumber>
      </PaginationContainer>
    </>
  );
};