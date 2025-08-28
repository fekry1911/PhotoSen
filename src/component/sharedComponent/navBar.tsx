import { useEffect, useState } from "react";
import navBarStyle from "../../styles/navBarStyle.module.css";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import type { IconType } from "react-icons";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [count, setCount] = useState<number>(0);
  const items = ["Home", "About", "Contact"];
  const pages = ["/", "/about", "/contact"];
  const [activeItem, setActiveItem] = useState<string>("Home");
  const [mediaItem] = useState<IconType[]>([
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaYoutube,
  ]);
  useEffect(() => {
    console.log("Count changed:", count);
  });
  console.log("render");

  return (
    <Navbar expand="lg" className="bg-black mb-3" variant="dark">
      <Container fluid>
        <Navbar.Brand
          onClick={() => setCount(count + 1)}
          href="#home"
          className="fs-3 fw-bold text-white"
        >
          PhotoSen
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav" className="justify-content-between">
          <Nav className="mx-auto d-flex">
            {items.map((item, index) => (
              <li key={item}>
                <Link
                  to={pages[index]}
                  className={navBarStyle.li}
                  style={{
                    textDecoration: "none",
                    fontSize: item === activeItem ? "20px" : "18px",
                    listStyle: "none",
                    fontWeight: item === activeItem ? "bold" : "normal",
                    margin: "0 10px",
                    color: item === activeItem ? "white" : "grey",
                    cursor: "pointer",
                  }}
                  onClick={() => setActiveItem(item)}
                >
                  {item}
                </Link>
              </li>
            ))}
          </Nav>

          <Nav className="d-flex">
            {mediaItem.map((Icon, index) => (
              <li
                key={index}
                className="mr-2 ps-2"
                style={{ listStyle: "none" }}
              >
                <Icon size={20} />
              </li>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
