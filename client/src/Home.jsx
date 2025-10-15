import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDebounce } from 'use-debounce';

import CardModal from './components/CardModal'
import Card from './components/Card';
import FilterBubble from './components/FilterBubble'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'

export default function Home() {

  const [modal, setModal] = useState(-1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState();
  const [filter, setFilter] = useState();
  const [searchQuery,setSearchQuery] = useState("");
  const [debouncedSearch] = useDebounce(searchQuery, 500)

  function loadData() {
    setLoading(true)
    setDataError(undefined)

    axios.get('/api/events', {
      params: {
        category: filter || undefined,
        q: debouncedSearch || undefined
      }
    })
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        setDataError(error);
      })
      .finally(() => { setLoading(false) });
  }


  useEffect(() => {
    loadData()
  }, [filter, debouncedSearch]
  );

  if (loading) {
    return <LoadingSpinner> </LoadingSpinner>}

  if (dataError) {
    return <ErrorMessage message={dataError} onRetry={loadData}> </ErrorMessage>;
  }

  return (
    <>

      {data.map((item, index) => (
        <CardModal
          id={item._id}
          key={index}
          name={item.name}
          date={new Intl.DateTimeFormat("en-us", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            timezone: "America",
            timeZoneName: "short"
          }).format(new Date(item.date))}
          location={item.location}
          description={item.description}
          category={item.category}
          imgURI={item.imgURI}
          num_attendees={item.num_attendees}
          isExpanded={modal === index}
          onClose={() => setModal(-1)}>
        </CardModal>
      ))}

      <div className="flex gap-4">
        <img src='/images/Goose.png'></img>
        {/* Source: (original work) Amy Li */}
        <h2 className="text-5xl mt-10"> Upcoming Events </h2>
      </div>

      <hr className="border-2"></hr>

      <div>
        <input type='search' placeholder="Search something!" name="search" size="40" value={searchQuery} onChange={(e) => {
          setSearchQuery(e.target.value) }} className="border-2 border-gray-800 rounded-lg p-2 m-3"></input>
        <button className="border-2 p-1 rounded-lg bg-gray-200"> Search </button>

        <FilterBubble name="Playtest"  style={`border-2 rounded-full pt-2 pb-2 pr-4 pl-4 font-semibold ml-10 ${
      filter === "Playtest" ? "bg-lime-600 text-white" : "bg-lime-400"}`}
      clicked={() => {setFilter((currentFilter) =>
        currentFilter === "Playtest" ? undefined : "Playtest")   }}> </FilterBubble>

        <FilterBubble name="Announcements" style={`border-2 rounded-full pt-2 pb-2 pr-4 pl-4 font-semibold m-3 ${
      filter === "Announcements" ? "bg-amber-500 text-white" : "bg-amber-300"}`}
      clicked={() => {setFilter((currentFilter) =>
        currentFilter === "Announcements" ? undefined : "Announcements"
      );
    }}> </FilterBubble>

        <FilterBubble name="Reports" style={`border-2 rounded-full pt-2 pb-2 pr-4 pl-4 font-semibold ${
      filter === "Reports" ? "bg-blue-500 text-white" : "bg-blue-300"}`}
      clicked={() => {setFilter((currentFilter) =>
        currentFilter === "Reports" ? undefined : "Reports"
      );
    }}> </FilterBubble>

      </div>

      <div className="flex flex-wrap items-stretch justify-stretch">

        {data.map((item, index) => (
          <Card
            key={index}
            name={item.name}
            date={new Intl.DateTimeFormat("en-us", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "numeric",
              timezone: "America",
              timeZoneName: "short"
            }).format(new Date(item.date))}
            location={item.location}
            description={item.description}
            category={item.category}
            imgURI={item.imgURI}
            onOpen={() => setModal(index)}>
          </Card>
        ))}

      </div>
    </>
  )
}
