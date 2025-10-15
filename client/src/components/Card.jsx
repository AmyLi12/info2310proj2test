export default function Card({ name, date, location, description, imgURI, onOpen }) {

    return (
        <button onClick={onOpen}>
        <div className="min-h-110 max-w-xs m-5 p-5 border-3 rounded-2xl">
            <div className="place-items-center">
                <img src={imgURI}></img>
                {/* Source: (original work) Amy Li */}
            </div>

            <h3 className='font-semibold text-xl text-left'> {name} </h3>
            <p className='text-left'> {date}, {location} </p>
            <p className="mt-3 text-left"> {description} </p>

            {/* <div className="place-items-center">
                <div className="flex flex-col max-w-fit m-4">
                    <button className="border-2 rounded-full p-2 bg-lime-400 font-semibold m-2"> I'm going! </button>
                    <button className="border-2 rounded-full p-2 bg-red-300 font-semibold m-2"> Not interested </button>
                </div>
            </div> */}
        </div>
        </button>
    )
}
