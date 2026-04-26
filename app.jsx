/* global React, ReactDOM */
function App() {
  const route = useRoute();
  useReveal();

  let page;
  if (route === "/" || route === "") page = <HomePage />;
  else if (route === "/projects") page = <ProjectsPage />;
  else if (route === "/future") page = <FuturePage />;
  else if (route === "/experience") page = <ExperiencePage />;
  else if (route === "/hobbies") page = <HobbiesPage />;
  else page = <HomePage />;

  return (
    <div className="shell" key={route}>
      <TopNav route={route} />
      {page}
      <Foot />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
