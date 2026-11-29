import { useState } from "react";
import "./App.css";

import Countdown from "./countdown";
import Landing from "./Landing";
import LoveLetter from "./LoveLetter";
import Gallery from "./Gallery";
import Video from "./Video";
import Gift from "./Gift";
import Finale from "./Finale";
import Stars from "./Stars";

function App() {
  const [page, setPage] = useState(0);

  const pages = [
    <Countdown next={() => setPage(1)} />,
    <Landing next={() => setPage(2)} />,
    <LoveLetter next={() => setPage(3)} />,
    <Gallery next={() => setPage(4)} />,
    <Video next={() => setPage(5)} />,
    <Gift next={() => setPage(6)} />,
    <Finale />,
  ];

  return (
    <div className="app">
      <Stars />
    

      <main className="page-container">
        {pages[page]}
      </main>

      <div className="page-number">
        {page + 1} / {pages.length}
      </div>
    </div>
  );
}

export default App;