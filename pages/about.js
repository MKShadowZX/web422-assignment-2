
import Link from "next/link";
import { Card } from "react-bootstrap";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";

export async function getStaticProps() {
  const response = await fetch(
    "https://openlibrary.org/works/OL453657W.json"
  );

  const data = await response.json();

  return {
    props: {
      book: data,
    },
  };
}

export default function About(props) {
  return (
    <>
      <PageHeader text="About the Developer - Merik Salvadore-Ally" />

      <Card>
        <Card.Body>
          <p>
            My name&apos;s Merik Salvadore-Ally and I&apos;m a Seneca Polytechnic student learning web development.
            This website was created for my WEB422 assignment.
          </p>

          <p>
            One of my interests is reading and exploring books. This website
            uses the Open Library API to display book information.
          </p>

          <p>
            Visit the <Link href="/">Books page</Link> to browse the available
            books.
          </p>
        </Card.Body>
      </Card>

      <br />

      <PageHeader text="Featured Book: The Colour of Magic" />

      <BookDetails
        book={props.book}
        workId="OL453657W"
        showFavouriteBtn={false}
      />
    </>
  );
}
