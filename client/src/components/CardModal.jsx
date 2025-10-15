import axios from "axios";
import { useState } from 'react';

export default function CardModal({ id, name, date, location, description, imgURI, num_attendees, isExpanded, onClose }) {

    const [rsvp, setRsvp] = useState(false);

    return (
        <div>
        {isExpanded &&
        <div className="flex items-center justify-center">
            <div className="absolute h-3/4 w-3/4 bg-red-100 z-10 mt-220 border-4 rounded-xl">
                <div className="flex">
                    <img src={imgURI} className="w-1/3 mr-4"></img>
                    {/* Source: (original work) Amy Li */}

                    <div className="flex flex-col mt-5 w-2/3">
                        <h3 className='font-semibold text-3xl'> {name} </h3>
                        <p className='text-xl'> {date}, {location} </p>
                        <p className="mt-3 text-lg"> {description} </p>
                        <p className="p-2"> Number of people interested: {num_attendees} </p>

                        <div className="flex max-w-fit mt-50">
                            {!rsvp && (
                                <button className="border-2 rounded-full p-2 bg-lime-400 font-semibold m-2"
                                onClick={() => {axios.post(`/api/events/${id}/rsvp`).then((response) => {setRsvp(true);})}}
                                > I'm going! </button>
                            )}

                            {rsvp && (
                                <button className="border-2 rounded-full p-2 bg-red-300 font-semibold m-2"
                                onClick={() => {axios.post(`/api/events/${id}/cancelrsvp`).then((response) =>  {setRsvp(false)})}}> Not interested </button>
                            )}
                        </div>

                        <button onClick={onClose} className="border-2 rounded-full p-2 bg-gray-300 font-semibold m-2"> Close Modal </button>
                    </div>
                </div>
            </div>
        </div>}
        </div>
    )
}
