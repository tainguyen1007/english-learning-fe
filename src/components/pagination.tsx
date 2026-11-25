"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import { IPagination } from "@/types/response";

interface TablePaginationProps {
  className?: string;
  pagination: IPagination;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const TablePagination = ({
  className,
  pagination,
  onPageChange,
  disabled = false,
}: TablePaginationProps) => {
  const { page, totalPages } = pagination;

  const pages = getPaginationPages(page, totalPages);

  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  const handlePageChange = (newPage: number) => {
    if (disabled || newPage < 1 || newPage > totalPages || newPage === page) {
      return;
    }

    onPageChange(newPage);
  };
  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            aria-disabled={isFirstPage || disabled}
            text=""
            tabIndex={isFirstPage || disabled ? -1 : 0}
            className={
              isFirstPage || disabled
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(page - 1);
            }}
          />
        </PaginationItem>

        {pages.map((item, index) => (
          <PaginationItem key={`${item}-${index}`}>
            {typeof item === "number" ? (
              <PaginationLink
                href="#"
                isActive={page === item}
                aria-disabled={disabled}
                tabIndex={disabled ? -1 : 0}
                className={
                  disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
                }
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(item);
                }}
              >
                {item}
              </PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        {totalPages === 0 && (
          <PaginationItem>
            <PaginationLink
              href="#"
              isActive
              aria-disabled={disabled}
              tabIndex={disabled ? -1 : 0}
              className={
                disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
              }
            >
              1
            </PaginationLink>
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            aria-disabled={isLastPage || disabled}
            text=""
            tabIndex={isLastPage || disabled ? -1 : 0}
            className={
              isLastPage || disabled
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(page + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default TablePagination;

function getPaginationPages(
  currentPage: number,
  totalPages: number,
  siblingCount = 1,
): (number | string)[] {
  const pages: (number | string)[] = [];

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - currentPage) <= siblingCount
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
}
