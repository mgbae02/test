import { useEffect, useRef, useState } from 'react';
import './App.css';

const sections = [
  { id: 'section1', name: '1' },
  { id: 'section2', name: '2' },
  { id: 'section3', name: '3' },
  { id: 'section4', name: '4' },
];

function App() {
  const sectionRefs = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex(
              (ref) => ref === entry.target
            );
            if (index !== -1) {
              setCurrentIndex(index);
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="container">
      <div className="rotating-menu">
        <div
          className="rudder"
          style={{ transform: `rotate(${currentIndex * 90}deg)` }}
        />
        <ul className="menu-labels">
          {sections.map((s, idx) => (
            <li
              key={s.id}
              className={idx === currentIndex ? 'active' : ''}
              onClick={() =>
                sectionRefs.current[idx]?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {s.name}
            </li>
          ))}
        </ul>
      </div>

      <div className="sections">
        {sections.map((section, idx) => (
          <div
            key={section.id}
            id={section.id}
            className="section"
            ref={(el) => (sectionRefs.current[idx] = el)}
          >
            <h1>{section.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
