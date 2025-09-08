import React, { useState } from "react";
import {
  IoSearch,
  IoFileTrayFull,
  IoPeople,
  IoChatbubbles,
  IoSettingsSharp,
} from "react-icons/io5";
import "./App.css";
import "./SearchBar.css"

const friendsList = [
  "Alice",
  "Bob",
  "Charlie",
  "David",
  "Eve",
  "Frank",
  "Grace",
  "Hannah",
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [visibleFields, setVisibleFields] = useState({
    All: true,
    Files: true,
    People: true,
    Chat: true,
  });

  const filteredFriends = friendsList.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const toggleField = (field) => {
    setVisibleFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const showResults = query.length > 0;

  return (
    <div className="advanced-search-wrapper">
      <div className={`search-wrapper ${showResults ? "expanded" : ""}`}>
        <IoSearch className="icon" />
        <textarea
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {showResults && (
          <div className="menu-bar">
            {visibleFields.All && <span className="menu-item">All</span>}
            {visibleFields.Files && (
              <span className="menu-item">
                <IoFileTrayFull /> Files
              </span>
            )}
            {visibleFields.People && (
              <span className="menu-item">
                <IoPeople /> People
              </span>
            )}
            {visibleFields.Chat && (
              <span className="menu-item">
                <IoChatbubbles /> Chat
              </span>
            )}
            <IoSettingsSharp
              className="settings-icon"
              onClick={() => setShowSettings(!showSettings)}
            />
          </div>
        )}

        {showResults && (
          <div className={`settings-panel ${showSettings ? "show" : ""}`}>
            {Object.keys(visibleFields).map((field) => (
              <label key={field} className="setting-item">
                <input
                  type="checkbox"
                  checked={visibleFields[field]}
                  onChange={() => toggleField(field)}
                />
                {field}
              </label>
            ))}
          </div>
        )}

        {showResults && filteredFriends.length > 0 && (
          <div className="results-left">
            {filteredFriends.map((name, idx) => {
              const regex = new RegExp(`(${query})`, "gi");
              const parts = name.split(regex);
              return (
                <div key={idx} className="result-item">
                  {parts.map((part, i) =>
                    part.toLowerCase() === query.toLowerCase() ? (
                      <mark key={i}>{part}</mark>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
