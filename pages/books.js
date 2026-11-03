
import { useState } from "react";
import useSWR from "swr";
import { useRouter } from "next/router";
import { Pagination, Table } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";

export default function Books() {
  const [page, setPage] = useState(1);
  const router = useRouter();

  let queryString = { ...router.query };
  let qParts = [];

  Object.entries(queryString).forEach(([key, value]) => {
    qParts.push(`${key}:${value}`);
  });

  if (qParts.length > 0) {
    queryString = qParts.join(" AND ");
  }

  const { data, error } = useSWR(
    router.isReady
      ? `https://openlibrary.org/search.json?q=${encodeURIComponent(
          queryString
        )}&page=${page}&limit=10`
      : null
  );

  function previousPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  function nextPage() {
    setPage(page + 1);
  }

  if (error) {
    return <p>Unable to load books. Please try again later.</p>;
  }

  if (!data) {
    return <p>Loading books...</p>;
  }

  return (
    <>
      <PageHeader
        text="Search Results"
        subtext={router.isReady ? router.asPath.split("?")[1] : ""}
      />

      <Table striped hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>First Published</th>
          </tr>
        </thead>

        <tbody>
          {data.docs?.map((book) => (
            <tr
              key={book.key}
              onClick={() => router.push(book.key)}
              style={{ cursor: "pointer" }}
            >
              <td>{book.title}</td>
              <td>{book.first_publish_year || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev
          onClick={previousPage}
          disabled={page === 1}
        />

        <Pagination.Item active>{page}</Pagination.Item>

        <Pagination.Next onClick={nextPage} />
      </Pagination>
    </>
  );
}