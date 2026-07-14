import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  image = "/default-player.jpg",
}) {
  return (
    <Card style={{ width: "18rem", margin: "20px" }}>
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
        </Card.Text>

        <Card.Text>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>

        <Card.Text>
          <strong>Jersey Number:</strong> {jerseyNumber}
        </Card.Text>

        <Card.Text>
          <strong>Age:</strong> {age}
        </Card.Text>

        <Button variant="primary">View Profile</Button>
      </Card.Body>
    </Card>
  );
}

export default Player;
