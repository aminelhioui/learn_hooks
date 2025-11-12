import Card from "react-bootstrap/Card";

// MovieCard présente les informations clés d'un film via une carte responsive.
export default function MovieCard({ movie }) {
  const { title, description, posterURL, rating } = movie;

  return (
    <Card className="h-100 shadow-sm">
      {posterURL && (
        <Card.Img
          variant="top"
          src={posterURL}
          alt={title}
          className="card-img-top"
        />
      )}
      <Card.Body>
        <Card.Title className="h5">{title}</Card.Title>
        <Card.Text className="card-description">
          {description?.length > 140 ? description.slice(0, 140) + "…" : description}
        </Card.Text>
        <hr className="hr-soft" />
        <Card.Text className="fw-semibold m-0">Note: {rating}/10</Card.Text>
      </Card.Body>
    </Card>
  );
}
