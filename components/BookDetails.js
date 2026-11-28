
import { useState, useEffect } from "react";
import { useAtom } from "jotai";
import { Button, Container, Row, Col } from "react-bootstrap";
import { favouritesAtom } from "@/store";
import {
  addToFavourites,
  removeFromFavourites
} from "@/lib/userData";

export default function BookDetails({ book, workId, showFavouriteBtn = true }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  useEffect(() => {
    setShowAdded(favouritesList?.includes(workId) || false);
  }, [favouritesList, workId]);

  const description =
    typeof book?.description === "string"
      ? book.description
      : book?.description?.value || "No description available.";

  async function favouritesClicked() {
    if (showAdded) {
      setFavouritesList(await removeFromFavourites(workId));
    } else {
      setFavouritesList(await addToFavourites(workId));
    }
  }

  return (
    <Container>
      <Row>
        <Col lg="4">
          <img
            onError={(event) => {
              event.target.onerror = null;
              event.target.src =
                "https://placehold.co/400x600?text=Cover+Not+Available";
            }}
            className="img-fluid w-100"
            src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
            alt="Cover Image"
          />
          <br />
          <br />
        </Col>

        <Col lg="8">
          <h2>{book?.title || "Untitled"}</h2>

          <h4>Description</h4>
          <p>{description}</p>

          <h4>Characters</h4>
          <p>
            {book?.subject_people?.join(", ") || "No characters listed."}
          </p>

          <h4>Settings</h4>
          <p>
            {book?.subject_places?.join(", ") || "No settings listed."}
          </p>

          <h4>More Information</h4>
          {book?.links?.length > 0 ? (
            <ul>
              {book.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.title || link.url}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No additional links available.</p>
          )}

          {showFavouriteBtn && (
            <Button
              variant={showAdded ? "primary" : "outline-primary"}
              onClick={favouritesClicked}
            >
              {showAdded ? "+ Favourite (added)" : "+ Favourite"}
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}
