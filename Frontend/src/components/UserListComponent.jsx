// src/components/UserListComponent.jsx
import React from 'react';
import PropTypes from 'prop-types';
import { FaUserCircle, FaCircle } from 'react-icons/fa'; // Import user icon and circle for status

const UserListComponent = ({ users }) => {
  return (
    <div className="card h-100 border-0" style={{ backgroundColor: '#2a2a3d', color: '#e0e0e0', borderRadius: '10px', boxShadow: '0 6px 20px rgba(0,0,0,0.4)' }}>
      <div className="card-header border-0 pb-2" style={{ backgroundColor: '#2a2a3d', color: '#f0f0f5', padding: '15px 18px', fontSize: '1.1rem', fontWeight: '600', borderBottom: '1px solid #3b3b54' }}>
        <FaUserCircle className="me-2" style={{ verticalAlign: 'middle' }} />
        Usuarios en la Sala
      </div>
      <div className="card-body p-0" style={{ overflowY: 'auto' }}>
        <ul className="list-group list-group-flush">
          {users.length > 0 ? (
            users.map((user, index) => (
              <li
                key={index}
                className="list-group-item d-flex align-items-center py-2 px-3"
                style={{ backgroundColor: 'transparent', border: 'none', color: '#e0e0e0', cursor: 'pointer', transition: 'background-color 0.2s ease-in-out' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3b3b54'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                {/* Online Status Indicator (e.g., green dot) */}
                <FaCircle className="me-2" style={{ color: '#28a745', fontSize: '0.6em' }} /> 
                
                {/* User Name/Email */}
                <span className="flex-grow-1 text-truncate">
                  {user.username || user.email.split('@')[0]}
                </span>
                
                {/* Optional: Add a subtle icon or indicator for current user, if needed */}
                {/* {user.id === YOUR_CURRENT_USER_ID && <FaStar className="ms-2 text-warning" />} */}
              </li>
            ))
          ) : (
            <li className="list-group-item py-3 px-3" style={{ backgroundColor: 'transparent', border: 'none', color: '#a0a0a0', fontStyle: 'italic', textAlign: 'center' }}>
              No hay usuarios conectados.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

UserListComponent.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      username: PropTypes.string,
      email: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default UserListComponent;