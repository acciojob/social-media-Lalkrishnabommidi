
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";
import EditPost from "./components/EditPost";
import Users from "./components/Users";
import Notifications from "./components/Notifications";

import "./styles/App.css";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        {/* Do not remove the main div */}

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <div className="page">
                <h2>Latest Posts</h2>
                <PostList />
              </div>
            }
          />

          <Route path="/users" element={<Users />} />

          <Route
            path="/users/:userId"
            element={<UserPosts />}
          />

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/create-post"
            element={<CreatePost />}
          />

          <Route
            path="/edit-post/:id"
            element={<EditPost />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

function UserPosts() {
  const { useParams } = require("react-router-dom");
  const { userId } = useParams();

  return (
    <div className="page">
      <h2>User Posts</h2>
      <PostList userId={userId} />
    </div>
  );
}

export default App;
