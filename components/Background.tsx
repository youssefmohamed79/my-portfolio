import "./background.css";

/* All facts here come from public/cv.pdf. Update both together. */
const entries = [
  {
    heading: "Education",
    items: [
      {
        title: "Arab Academy for Science, Technology & Maritime Transport",
        meta: "B.Sc. Computer Engineering · Alexandria, Egypt",
        text: "Third year, expected graduation 2028. CGPA 3.30.",
      },
    ],
  },
  {
    heading: "Work",
    items: [
      {
        title: "Kitchen Helper",
        meta: "Feldberger Hof Hotel · Germany",
        text: "Supported daily kitchen operations in a fast-paced team, communicating in German and English.",
      },
      {
        title: "Cold Caller",
        meta: "RES Real Estate Solution",
        text: "Made outbound calls about property acquisition in the United States, in English.",
      },
    ],
  },
  {
    heading: "Training",
    items: [
      {
        title: "Big Data Analytics",
        meta: "WE · 3 weeks",
        text: "Introduction to big data analytics and data visualization with Power BI.",
      },
    ],
  },
  {
    heading: "Languages",
    items: [{ title: "Arabic, English, German", meta: "Native · Fluent · A2", text: "" }],
  },
];

export default function Background() {
  return (
    <section id="background" className="bg-section" aria-labelledby="background-title">
      <div className="bg-sheet reveal">
        <h2 id="background-title">Background</h2>
        {entries.map(({ heading, items }) => (
          <div className="bg-row" key={heading}>
            <h3>{heading}</h3>
            <div>
              {items.map((item) => (
                <div className="bg-item" key={item.title}>
                  <h4>{item.title}</h4>
                  <p className="bg-meta">{item.meta}</p>
                  {item.text && <p>{item.text}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
