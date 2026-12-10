//Code help from https://dev.to/harini_magesh_fa40041cf8d/browserrouter-in-react-49j5

import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import CustomCursor from "./components/CustomCursor.jsx";
import Home from "./pages/Home.jsx";
import Nav from "./components/Nav.jsx";
import Object1 from "./pages/Object1.jsx";
import Object2 from "./pages/Object2.jsx";
import Object3 from "./pages/Object3.jsx";
import Sources from "./pages/Sources.jsx";

function Layout() {
  const pathname = useLocation().pathname;
  const hasPageNav = pathname === "/" || pathname === "/object1" || pathname === "/object2" || pathname === "/object3";

  return (
    <>
      <CustomCursor />
      {!hasPageNav && <div className="site-nav-row"><Nav inline /></div>}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/object1" element={<Object1 />} />
        <Route path="/object2" element={<Object2 />} />
        <Route path="/object3" element={<Object3 />} />
        <Route path="/sources" element={<Sources />} />
      </Routes>
    </>
  );
}
// changed to hashrouter for github launch https://reactrouter.com/api/declarative-routers/HashRouter
export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
