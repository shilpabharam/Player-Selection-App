import React, { useState } from 'react';
import './style.css';

const PLAYERS = [
  { id: 1, name: 'Rohit', role: 'Batsman' },
  { id: 2, name: 'Virat', role: 'Batsman' },
  { id: 3, name: 'Gill', role: 'Batsman' },
  { id: 4, name: 'Surya', role: 'Batsman' },
  { id: 5, name: 'Iyer', role: 'Batsman' },

  { id: 6, name: 'Bumrah', role: 'Bowler' },
  { id: 7, name: 'Shami', role: 'Bowler' },
  { id: 8, name: 'Siraj', role: 'Bowler' },
  { id: 9, name: 'Kuldeep', role: 'Bowler' },
  { id: 10, name: 'Chahal', role: 'Bowler' },

  { id: 11, name: 'Hardik', role: 'All-rounder' },
  { id: 12, name: 'Jadeja', role: 'All-rounder' },
  { id: 13, name: 'Axar', role: 'All-rounder' },

  { id: 14, name: 'Pant', role: 'Wicket Keeper' },
  { id: 15, name: 'KL Rahul', role: 'Wicket Keeper' },
];

const MAX_TEAM_SIZE = 11;
const ROLE_LIMIT = 3;

export default function App() {
  const [team, setTeam] = useState([]);

  /** Count players by role */
  const roleCount = team.reduce((acc, p) => {
    acc[p.role] = (acc[p.role] || 0) + 1;
    return acc;
  }, {});

  const isTeamFull = team.length === MAX_TEAM_SIZE;

  const isPlayerSelected = (id) =>
    team.some((player) => player.id === id);

  const isRoleLimitReached = (role) =>
    (roleCount[role] || 0) >= ROLE_LIMIT;

  const handleAdd = (player) => {
    if (isTeamFull || isPlayerSelected(player.id) || isRoleLimitReached(player.role)) {
      return;
    }
    setTeam([...team, player]);
  };

  const handleRemove = (id) => {
    setTeam(team.filter((player) => player.id !== id));
  };

  return (
    <div className="container">
      <h2>🏏 Team Selection</h2>

      {/* Counters */}
      <div className="stats">
        <p>Team: {team.length}/{MAX_TEAM_SIZE}</p>
        {['Batsman', 'Bowler', 'All-rounder', 'Wicket Keeper'].map((role) => (
          <p key={role}>
            {role}: {(roleCount[role] || 0)}/{ROLE_LIMIT}
          </p>
        ))}
      </div>

      {isTeamFull && (
        <p className="warning">⚠️ Team is full. Remove a player to add more.</p>
      )}

      {/* Player List */}
      <h3>Available Players</h3>
      <ul className="list">
        {PLAYERS.map((player) => {
          const disabled =
            isTeamFull ||
            isPlayerSelected(player.id) ||
            isRoleLimitReached(player.role);

          return (
            <li
              key={player.id}
              className={isPlayerSelected(player.id) ? 'selected' : ''}
            >
              <span>
                {player.name} <small>({player.role})</small>
              </span>
              <button disabled={disabled} onClick={() => handleAdd(player)}>
                Add
              </button>
            </li>
          );
        })}
      </ul>

      {/* Selected Team */}
      <h3>Selected Team</h3>
      <ul className="list">
        {team.map((player) => (
          <li key={player.id} className="selected">
            <span>
              {player.name} <small>({player.role})</small>
            </span>
            <button className="remove" onClick={() => handleRemove(player.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
