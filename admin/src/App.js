// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./component/privateroute";
import Homepage from "./component/Homepage";
import Login from "./component/login";
import Signup from "./component/SignUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Homepage />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/> }/>
      </Routes>
    </Router>
  );
}

export default App;
