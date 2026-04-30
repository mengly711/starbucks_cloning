import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Themain from "./layout/Themain";

import MenuLayout from "./layout/MenuLayout";
import SecondMenu from "./pages/SecondMenu";
import Previous from "./pages/Previous";
import Featured from "./pages/Featured";
import Favorite from "./pages/Favorite";

import Reward from "./components/Reward";
import Giftcard from "./components/Giftcard";
import AuthForm from "./components/Authform";
import Joinnow from "./components/Joinnow";

import Card001 from "./cards/Cards001";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* MAIN LAYOUT */}
        <Route path="/" element={<Themain />}>
          <Route index element={<Home />} />

          <Route path="reward" element={<Reward />} />
          <Route path="gift">
            <Route index element={<Giftcard />} />
           <Route path="card/:id" element={<Card001 />} />
          </Route>

          <Route path="login" element={<AuthForm />} />
          <Route path="join" element={<Joinnow />} />

          <Route path="menu" element={<MenuLayout />}>
            <Route index element={<SecondMenu />} />
            <Route path="featured" element={<Featured />} />
            <Route path="previous" element={<Previous />} />
            <Route path="favorite" element={<Favorite />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
