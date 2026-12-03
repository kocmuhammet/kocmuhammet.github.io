import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card className="project-card-view h-100 d-flex flex-column">
      <div className="project-img-wrapper">
        <Card.Img variant="top" src={props.imgPath} alt={props.title} />
      </div>

      <Card.Body className="d-flex flex-column flex-grow-1">
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        
        <Card.Text className="project-card-text flex-grow-1">
          {props.description}
        </Card.Text>

        {/* Butonları kartın en altına sabitleyen kapsayıcı */}
        <div className="project-card-buttons mt-auto pt-3">
          {props.ghLink && (
            <Button
              variant="primary"
              href={props.ghLink}
              target="_blank"
              rel="noreferrer"
            >
              <BsGithub /> &nbsp;
              {props.isBlog ? "Blog" : "GitHub"}
            </Button>
          )}

          {!props.isBlog && props.demoLink && (
            <Button
              variant="primary"
              href={props.demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite /> &nbsp;
              {"Canlı Site"}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;