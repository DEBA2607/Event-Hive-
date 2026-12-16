import "./HomePage.css";
import OrganizerNavbar from "../OrganizerComponents/OrganizerNavbar";
import AttendeeNavbar from "../AttendeeComponents/AttendeeNavbar";
import { useNavigate } from "react-router-dom";
const HomePage = ({ role }) => {
  const navigate=useNavigate();
  const isOrganizer = role === "organizer";
  const isAttendee = role === "attendee";

  return (
    <>
      {isOrganizer && <OrganizerNavbar />}
      {isAttendee && <AttendeeNavbar />}

      <div className="home-wrapper">
        <section className="welcome">
          <h1>Welcome to EventHive</h1>
          <p>
            Your premier platform for discovering and managing amazing events
          </p>
        </section>

       
        <section className="features">
          <div className="feature-card">
            <h3>Diverse Events</h3>
            <p>Discover conferences, concerts, workshops and more</p>
          </div>

          <div className="feature-card">
            <h3>Easy Registration</h3>
            <p>Simple and secure event registration</p>
          </div>

          <div className="feature-card">
            <h3>Event Management</h3>
            <p>Powerful tools for organizers</p>
          </div>
        </section>

      
        {isOrganizer && (
          <section className="action-section">
            <h2>Manage Your Events</h2>
            <p>Create and manage your event listings</p>

            <div className="btn-group">
              <button className="btn create" onClick={()=>{navigate('/eventForm/addevents')}}>Create New Event</button>
              <button className="btn view" onClick={()=>navigate('/eventdetails')} >View All Events</button>
            </div>
          </section>
        )}

       
        {isAttendee && (
          <section className="action-section">
            <h2>Explore Exciting Events</h2>
            <p>Discover amazing events happening around you</p>

            <button className="btn browse" onClick={()=>navigate('/eventattendee')} >Browse Events</button>
          </section>
        )}

        <footer className="contact">
          <h3>Contact Us</h3>
          <p>Email: trojanhorses@eventhive.com</p>
          <p>Phone: 7687564536</p>
        </footer>
      </div>
    </>
  );
};

export default HomePage;