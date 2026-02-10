import { useState, useEffect } from 'react';
import paternImg from './assets/images/patern.svg';
import axios from 'axios';
import TeaCard from './components/TeaCard.jsx';

function App() {
  const [data, setData] = useState([]); // целата листа на чаеви
  const [loading, setLoading] = useState(true);
  const [activeList, setActiveList] = useState([]); // која листа се прикажува

  // function to fetch data on first render
  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = '/data.json';
        const res = await axios.get(url);
        console.log('Fetched data:', res.data);
        setData(res.data);
        setActiveList(res.data);
      } catch (error) {
        console.error('Error fetching data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // function to filter avaliable teas
  const filterData = () => {
    const filtered = data.filter((tea) => tea.avaliable === true);
    setActiveList(filtered);
  };

  // Log на аvaliableTeas
  useEffect(() => {
    console.log('Filtered teas initiated: ', activeList);
  }, [activeList]);

  return (
    <div className="lg:flex lg:flex-col lg:items-center bg-main-bg my-20 px-9 pt-18 pb-5 rounded-xl lg:max-w-5xl">
      {/* Header */}
      <div className="lg:max-w-xl">
        <div className="relative mb-3">
          <img
            src={paternImg}
            className="-top-8 -right-9 lg:right-31 z-0 absolute"
            alt="Patern image"
          />
          <h1 className="z-999 relative mb-4 font-bold text-white text-3xl lg:text-4xl text-center">
            Our Teas ☕
          </h1>
          <p className="z-0 relative lg:mb-6 font-bold text-body-text text-center">
            Our tea selection features carefully chosen green and white teas,
            known for their delicate flavors and natural freshness, sourced from
            renowned tea-growing regions and gently processed to preserve their
            character.
          </p>
        </div>

        <div className="flex justify-between lg:justify-center lg:space-x-3.5 mb-8 font-bold text-white text-sm">
          <button
            className="hover:bg-gray-500 active:bg-gray-500 px-4 py-2 rounded-md cursor-pointer"
            onClick={() => setActiveList(data)}
          >
            All Products
          </button>
          <button
            className="hover:bg-gray-500 active:bg-gray-500 px-4 py-2 rounded-md cursor-pointer"
            onClick={filterData}
          >
            Avaliable Now
          </button>
        </div>
      </div>

      {/* cards components */}
      <section className="lg:gap-6 lg:grid lg:grid-cols-3">
        {/* Го праќаме преку пропс само објектот кој е еден елемент (со цело инфо) од activeList низата */}
        {activeList.map((tea) => ( 
          <TeaCard 
            key={tea.id} 
            tea={tea} 
          />
        ))}
      </section>
    </div>
  );
}

export default App;
