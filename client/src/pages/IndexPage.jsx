/* eslint-disable react/jsx-key */
import axios from "axios";
import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { BsArrowRightShort } from "react-icons/bs";
import { BiLike } from "react-icons/bi";
import { RiDeleteBinLine } from 'react-icons/ri';
import { UserContext } from "../UserContext";

  export default function IndexPage() {
    const {user} = useContext(UserContext);
    const [events, setEvents] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [eventToDelete, setEventToDelete] = useState(null);
    const [newEventsCount, setNewEventsCount] = useState(0);

    const defaultEventImage = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80";

   //! Fetch events from the server ---------------------------------------------------------------
    useEffect(() => {
      
      axios
        .get("/createEvent")
        .then((response) => {
          setEvents(response.data);
        })
        .catch((error) => {
          console.error("Error fetching events:", error);
        });

      // Poll for new events every 15 seconds
      const pollInterval = setInterval(() => {
        axios
          .get("/createEvent")
          .then((response) => {
            setEvents((prevEvents) => {
              if (prevEvents.length > 0 && response.data.length > prevEvents.length) {
                setNewEventsCount(response.data.length - prevEvents.length);
              }
              return response.data;
            });
          })
          .catch((error) => console.error("Error polling events:", error));
      }, 15000);

      return () => clearInterval(pollInterval);
    }, []);

    const filteredEvents = events.filter(event => 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizedBy.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
  //! Like Functionality --------------------------------------------------------------
    const handleLike = (eventId) => {
      if (!user) {
        alert("Please log in to like events!");
        return;
      }
      axios
        .post(`/event/${eventId}`)
        .then((response) => {
            setEvents((prevEvents) =>
            prevEvents.map((event) =>
              event._id === eventId
                ? { ...event, likes: response.data.likes, likedBy: response.data.likedBy }
                : event
            )
          );
        })
        .catch((error) => {
          console.error("Error liking ", error);
        });
    };
  
  //! Delete Functionality --------------------------------------------------------------
    const triggerDelete = (eventId) => {
      setEventToDelete(eventId);
      setShowDeleteModal(true);
    };

    const confirmDelete = () => {
      if (eventToDelete) {
        axios
          .delete(`/events/${eventToDelete}`)
          .then(() => {
            setEvents((prevEvents) => prevEvents.filter((event) => event._id !== eventToDelete));
            setShowDeleteModal(false);
            setEventToDelete(null);
          })
          .catch((error) => {
            console.error("Error deleting event:", error);
            alert("Failed to delete event");
            setShowDeleteModal(false);
            setEventToDelete(null);
          });
      }
    };

    const cancelDelete = () => {
      setShowDeleteModal(false);
      setEventToDelete(null);
    };
  

    return (
      <>
      {newEventsCount > 0 && (
        <div className="fixed bottom-10 right-10 z-[100] bg-blue-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 transition-all duration-500 animate-bounce">
          <div>
            <span className="font-bold">{newEventsCount}</span> new event(s) available! 
          </div>
          <button 
             onClick={() => {
                setNewEventsCount(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
             className="text-sm underline cursor-pointer hover:text-blue-200"
          >
            Show me
          </button>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96">
            <h2 className="text-xl font-bold mb-4">Delete Event</h2>
            <p className="mb-6 text-gray-600">Are you sure you want to delete this event? This action cannot be undone.</p>
            <div className="flex justify-end gap-4">
              <button onClick={cancelDelete} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-1 flex flex-col">
        <div className="hidden sm:block mt-4 mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 mx-10 text-white shadow-xl flex flex-col items-center justify-center text-center">
             <h1 className="text-4xl font-extrabold mb-4">Discover Amazing Events</h1>
             <p className="text-lg opacity-90 max-w-2xl">Find your next favorite concert, workshop, or meetup happening right now.</p>
          </div>
        </div>

        <div className="mx-10 my-5 grid gap-x-6 gap-y-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:mx-5 ">
          <div className="col-span-full mb-4">
            <input 
              type="text" 
              placeholder="Search events..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary h-12 transition-colors"
            />
          </div>
        
        {/*-------------------------- Checking whether there is a event or not-------------------  */}
        {filteredEvents.length > 0 && filteredEvents.map((event) => {
          const eventDate = new Date(event.eventDate);
          const currentDate = new Date();
          
          //! Check the event date is passed or not --------------------------------------------------------------------------------------- 
          if (eventDate > currentDate || eventDate.toDateString() === currentDate.toDateString()){
            return (
              <div className="bg-white dark:bg-gray-800 rounded-xl relative shadow-sm border border-gray-100 dark:border-gray-700 transition-colors" key={event._id}>
              <div className='rounded-t-xl object-contain relative'>
                <img
                  src={event.image ? `http://localhost:4000/api/${event.image}` : defaultEventImage}
                  alt={event.title}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                <div className="absolute flex gap-4 bottom-4 right-4">
                <button onClick={() => handleLike(event._id)}>
                  <BiLike className={`w-10 h-10 p-2 rounded-full shadow-lg transition-all ${event.likedBy && event.likedBy.includes(user?._id) ? 'bg-primary text-white dark:bg-blue-600' : 'bg-white dark:bg-gray-700 hover:text-primary dark:text-white dark:hover:text-blue-400'}`} />
                </button>
                {user && user.name.toUpperCase() === event.owner.toUpperCase() && (
                  <button onClick={() => triggerDelete(event._id)}>
                    <RiDeleteBinLine className="w-10 h-10 bg-white dark:bg-gray-700 p-2 rounded-full shadow-lg transition-all hover:text-red-600 dark:text-white dark:hover:text-red-400" />
                  </button>
                )}
                </div>
              </div>

              <div className="m-2 grid gap-2">
                <div className="flex justify-between items-center">
                  <h1 className="font-bold text-lg mt-2 text-gray-900 dark:text-gray-100">{event.title.toUpperCase()}</h1>
                  <div className="flex gap-2 items-center mr-4 text-red-600 dark:text-red-400"> <BiLike /> {event.likes}</div>
                </div>
                

                <div className="flex text-sm flex-nowrap justify-between text-primarydark dark:text-blue-400 font-bold mr-4">
                  <div>{event.eventDate.split("T")[0]}, {event.eventTime}</div>
                  <div>{event.ticketPrice === 0? 'Free' : 'Rs. '+ event.ticketPrice}</div>
                </div>

                <div className="text-xs flex flex-col flex-wrap truncate-text text-gray-600 dark:text-gray-400">{event.description}</div>
                <div className="flex justify-between items-center my-2 mr-4">
                  <div className="text-sm text-primarydark dark:text-blue-400">Organized By: <br /><span className="font-bold text-gray-900 dark:text-gray-100">{event.organizedBy}</span></div>
                  <div className="text-sm text-primarydark dark:text-blue-400">Created By: <br/> <span className="font-semibold text-gray-900 dark:text-gray-100">{event.owner.toUpperCase()}</span></div>
                </div>
                <Link to={'/event/'+event._id} className="flex justify-center">
                  <button className="primary flex items-center gap-2">Book Ticket< BsArrowRightShort className="w-6 h-6" /></button>
                </Link>
                
              </div>
            </div>
            )
          }
          return null;
        }   
        )}
        </div>
      </div>
      </>
        
      )
  }
  