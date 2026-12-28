/**import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [token, setToken] = useState(null);

  return (
    <div>
      {!token
        ? <Login setToken={setToken} />
        : <Dashboard token={token} />}
    </div>
  );
}

export default App;
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {

  //const [token, setToken] = useState(null);
const storedToken =
  localStorage.getItem("token");

const [token, setToken] = useState(
  storedToken || null
);

  const [page, setPage] = useState("login");

  // LOGIN SUCCESS
  if (token) {
    return <Dashboard token={token} />;
  }

  // REGISTER PAGE
  if (page === "register") {
    return (
      <Register
        goToLogin={() => setPage("login")}
      />
    );
  }

  // LOGIN PAGE
  return (
    <Login
      setToken={setToken}
      goToRegister={() =>
        setPage("register")
      }
    />
  );
}

export default App;


import { useState } from "react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {

  // RESTORE EXISTING SESSION
  const storedToken = localStorage.getItem("token");

  const [token, setToken] = useState(
    storedToken || null
  );

  // DEFAULT PUBLIC LANDING PAGE
  const [page, setPage] = useState("landing");

  // AUTHENTICATED USERS
  if (token) {
    return <Dashboard token={token} />;
  }

  // PUBLIC LANDING PAGE
  if (page === "landing") {
    return (
      <Landing
        goToLogin={() => setPage("login")}
      />
    );
  }

  // REGISTRATION PAGE
  if (page === "register") {
    return (
      <Register
        goToLogin={() => setPage("login")}
      />
    );
  }

  // EXISTING LOGIN PAGE
  return (
    <Login
      setToken={setToken}
      goToRegister={() => setPage("register")}
      goToLanding={() => setPage("landing")}
    />
  );
}

export default App;


import { useState } from "react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";

function App() {

  // RESTORE EXISTING AUTHENTICATED SESSION
  const storedToken = localStorage.getItem("token");

  const [token, setToken] = useState(
    storedToken || null
  );

  // PUBLIC NAVIGATION
  const [page, setPage] = useState("landing");
  

  // AUTHENTICATED DASHBOARD
  if (token) {
    return <Dashboard token={token} />;
  }

  // PUBLIC WEBSITE
  if (page === "landing") {
    return (
      <Landing
        goToLogin={() => setPage("login")}
        goToProjects={() => setPage("projects")}
      />
    );
  }

  // REGISTRATION
  if (page === "register") {
    return (
      <Register
        goToLogin={() => setPage("login")}
      />
    );
  }
  if (page === "projects") {
  return (
    <Projects
      goToLanding={() => setPage("landing")}
    />
  );
}

  // EXISTING LOGIN
  return (
    <Login
      setToken={setToken}
      goToRegister={() => setPage("register")}
      goToLanding={() => setPage("landing")}
    />
  );
}

export default App;**/

import { useState } from "react";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Projects from "./pages/projects/Projects";
import ProjectDetails from "./pages/projects/ProjectDetails";
import Employment from "./pages/work/Employment";
import Academy from "./pages/academy/Academy";

function App() {
  const storedToken = localStorage.getItem("token");

  const [token, setToken] = useState(storedToken || null);
  const [page, setPage] = useState("landing");
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  if (token) {
    return <Dashboard token={token} />;
  }

  if (page === "projects") {
    return (
      <Projects
        goToLanding={() => setPage("landing")}
        onOpenProject={(projectId) => {
          setSelectedProjectId(projectId);
          setPage("project-details");
        }}
      />
    );
  }

  if (page === "project-details") {
    return (
      <ProjectDetails
        projectId={selectedProjectId}
        goToProjects={() => setPage("projects")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        goToLogin={() => setPage("login")}
      />
    );
  }

  if (page === "login") {
    return (
      <Login
        setToken={setToken}
        goToRegister={() => setPage("register")}
        goToLanding={() => setPage("landing")}
      />
    );
  }
  if (page === "employment") {
  return (
    <Employment
      goToLanding={() => setPage("landing")}
    />
  );
}
if (page === "academy") {
  return (
    <Academy
      goToLanding={() => setPage("landing")}
      goToLogin={() => setPage("login")}
    />
  );
}

  return (
    <Landing
      goToLogin={() => setPage("login")}
      goToProjects={() => setPage("projects")}
      goToWork={() => setPage("employment")}
      goToAcademy={() => setPage("academy")}
    />
  );
}

export default App;

