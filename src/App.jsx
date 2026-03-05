import React from "react";

// CSS
import "./App.css";

// Components
import ProfileCard from "./components/ProfileCard";

// Images
import myProfile from "../public/profile.jpeg";

const App = () => {
  return (
    <div>
      <ProfileCard
        image={myProfile}
        name="Hashim Malik"
        bio="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam corrupti eligendi eaque nihil possimus asperiores mollitia, atque quaerat qui earum!"
      />
    </div>
  );
};

export default App;
