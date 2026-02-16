import RoomItem from './RoomItem';
import '../styles/RoomList.css'; // Import the CSS file for styling

const RoomList = ({ rooms }) => {
  // If 'rooms' is not an array, return null to prevent errors
  if (!Array.isArray(rooms)) return null;

  return (
    // The 'room-list-grid' class applies the CSS Grid properties
    // to arrange the RoomItem components in columns.
    <div className="room-list-grid">
      {rooms.map((room) => (
        // For each room object, render a RoomItem component.
        // 'key' is important for React to efficiently update lists.
        <RoomItem key={room.room_id} room={room} />
      ))}
    </div>
  );
};

export default RoomList;