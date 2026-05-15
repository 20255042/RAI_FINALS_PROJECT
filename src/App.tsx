import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Home from './pages/Home.tsx';
import Add from './pages/Add.tsx';
import Edit from "./pages/Edit.tsx";
import Details from "./pages/Details.tsx";

function App(){
  return(
    <>
    <Router>
     <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#/">Rai, Sandara C.</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#/">Home</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="#/home" element={<Home />} />
        <Route path="#/add" element={<Add />} />
        <Route path="#/edit/:id" element={<Edit />} />
        <Route path="#/student/:id" element={<Details />} />

        
        
      </Routes>
    </Router>
  
    
    </>
  )
}
export default App