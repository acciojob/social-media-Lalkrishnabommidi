
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams
} from "react-router-dom";

import { Provider } from "react-redux";
import { store } from "./redux/store";

import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";
import EditPost from "./components/EditPost";
import Users from "./components/Users";
import Notifications from "./components/Notifications";

import "./styles/App.css";

const UserPosts = () => {
  const { userId } = useParams();

  const users = store.getState().social.users;
  const user = users.find(u => u.id === userId);

  return (
    <div className="page">
      <h2>{user ? `${user.name}'s Posts` : "User Posts"}</h2>
      <PostList userId={userId} />
    </div>
  );
};

const Home = () => {
  return (
    <div className="page">
      <h2>Latest Posts</h2>
      <PostList />
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div className="app-container">
          {/* Do not remove the main div */}

          <header className="app-header">
            <h1>Social Media App</h1>
          </header>

          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/users" element={<Users />} />
              <Route path="/users/:userId" element={<UserPosts />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/create-post" element={<CreatePost />} />
              <Route path="/edit-post/:id" element={<EditPost />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
