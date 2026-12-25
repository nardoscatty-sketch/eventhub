function About() {
  return (
    <section className="about">
      <h1>About EventHub</h1>
      <p>
        EventHub is a small multi-page app for finding community events, reading the details and
        adding your own. It was built as a React bootcamp project to practise three things:
      </p>
      <ul>
        <li>
          <strong>React Router</strong> for separate pages that never reload the app.
        </li>
        <li>
          <strong>useEffect</strong> for loading data, with loading, error and empty states.
        </li>
        <li>
          <strong>Controlled forms</strong> with validation, one message for each field.
        </li>
      </ul>
      <p>
        The sample events are fictional. Events you add are saved in your own browser, so they are
        still here after you refresh the page.
      </p>
      <p className="about-credit">Made by Nardos Mekonnen.</p>
    </section>
  );
}

export default About;
