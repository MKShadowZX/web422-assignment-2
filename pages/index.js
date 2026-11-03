
import { useState, useEffect } from "react";
import useSWR from "swr";
import { useRouter } from "next/router";
import { Pagination, Table } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";


/**************************************************************************
 *
 * WEB422 – Assignment 1
 *
 * I declare that this assignment is my own work in accordance with Seneca's
 * Academic Integrity Policy:
 *
 * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 * Name: Merik Salvadore-Ally  Student ID: 028966158  Date: 10-22-2026
 *
 **************************************************************************/
export default function Home() {
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState([]);
  const router = useRouter();

  const author = "Terry Pratchett";

  const { data, error } = useSWR(
    `https://openlibrary.org/search.json?q=author:${encodeURIComponent(
      author
    )}&page=${page}&limit=10`
  );

  useEffect(() => {
    if (data) {
      setPageData(data);
    }
  }, [data]);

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

  return (
    <>
      <PageHeader text={`Novels by ${author}`} />

      <Table striped hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>First Published</th>
          </tr>
        </thead>

        <tbody>
          {pageData.docs?.map((book) => (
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