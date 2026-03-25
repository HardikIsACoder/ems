import axios from "axios";

import { AiFillCalendar } from "react-icons/ai";
import { MdLocationPin } from "react-icons/md";
import { FaCopy, FaWhatsappSquare, FaFacebook } from "react-icons/fa";
import { RiDeleteBinLine } from 'react-icons/ri';
import { useContext, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom"
import { UserContext } from "../UserContext";

export default function EventPage() {
  const {id} = useParams();
  const [event, setEvent] = useState(null);
  const {user} = useContext(UserContext);
  const [redirect, setRedirect] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const defaultEventImage = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1440&q=80";

  //! Fetching the event data from server by ID ------------------------------------------
  useEffect(()=>{
    if(!id){
      return;
    }
    axios.get(`/event/${id}`).then(response => {
      setEvent(response.data)
    }).catch((error) => {
      console.error("Error fetching events:", error);
    });
  }, [id])

  //! Copy Functionalities -----------------------------------------------
  const handleCopyLink = () => {
    const linkToShare = window.location.href;
    navigator.clipboard.writeText(linkToShare).then(() => {
      alert('Link copied to clipboard!');
    });
  };

  const handleWhatsAppShare = () => {
    const linkToShare = window.location.href;
    const whatsappMessage = encodeURIComponent(`${linkToShare}`);
    window.open(`whatsapp://send?text=${whatsappMessage}`);
  };

  const handleFacebookShare = () => {
    const linkToShare = window.location.href;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(linkToShare)}`;
    window.open(facebookShareUrl);
  };

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    axios
      .delete(`/events/${id}`)
      .then(() => {
        setRedirect(true);
      })
      .catch((error) => {
        console.error("Error deleting event:", error);
        alert("Failed to delete event");
        setShowDeleteModal(false);
      });
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };
  
  if (redirect) {
    return <Navigate to="/" />;
  }
  
if (!event) return '';
  return (
    <div className="flex flex-col mx-5 xl:mx-32 md:mx-10 mt-5 flex-grow mb-10">
      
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

      <div>
        <img 
          src={event.image ? `http://localhost:4000/api/${event.image}` : defaultEventImage} 
          alt={event.title} 
          className='w-full max-h-[500px] rounded-xl object-cover shadow-sm aspect-video'
        />
      </div>

      <div className="flex justify-between mt-8 mx-2">
          <h1 className="text-3xl md:text-5xl font-extrabold">{event.title.toUpperCase()}</h1>
          <div className="flex gap-4">
            {user && user.name.toUpperCase() === event.owner.toUpperCase() && (
              <button onClick={handleDeleteClick} className="bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-700 transition-colors">
                <RiDeleteBinLine /> Delete
              </button>
            )}
            <Link to={'/event/'+event._id+ '/ordersummary'}>
              <button className="primary">Book Ticket</button>  
            </Link>
          </div>
      </div>
      <div className="mx-2">
          <h2 className="text-md md:text-xl font-bold mt-3 text-primarydark">{event.ticketPrice === 0? 'Free' : 'LKR. '+ event.ticketPrice}</h2>
      </div>
      <div className="mx-2 mt-5 text-md md:text-lg truncate-3-lines">
        {event.description}
      </div>
      <div className="mx-2 mt-5 text-md md:text-xl font-bold text-primarydark">
        Organized By {event.organizedBy}
        
      </div>
      <div className="mx-2 mt-5">
        <h1 className="text-md md:text-xl font-extrabold">When and Where </h1>
        <div className="sm:mx-5 lg:mx-32 mt-6 flex flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <AiFillCalendar className="w-auto h-5 text-primarydark "/>
            <div className="flex flex-col gap-1">
              
              <h1 className="text-md md:text-lg font-extrabold">Date and Time</h1>
              <div className="text-sm md:text-lg">
              Date: {event.eventDate.split("T")[0]} <br />Time: {event.eventTime}
              </div>
            </div>
            
          </div>
          <div className="">
            <div className="flex items-center gap-4">
            <MdLocationPin className="w-auto h-5 text-primarydark "/>
            <div className="flex flex-col gap-1">
              
              <h1 className="text-md md:text-lg font-extrabold">Location</h1>
              <div className="text-sm md:text-lg">
                {event.location}
              </div>
            </div>
            
          </div>
          </div>
        </div>
            
      </div>
      <div className="mx-2 mt-5 text-md md:text-xl font-extrabold">
        Share with friends
        <div className="mt-10 flex gap-5 mx-10 md:mx-32 ">
        <button onClick={handleCopyLink}>
            <FaCopy className="w-auto h-6" />
          </button>

          <button onClick={handleWhatsAppShare}>
            <FaWhatsappSquare className="w-auto h-6" />
          </button>

          <button onClick={handleFacebookShare}>
            <FaFacebook className="w-auto h-6" />
          </button>

        </div>
      </div>


    </div>
  )
}
