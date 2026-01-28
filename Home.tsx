import React from 'react';
import Hero from './Hero';
import Row from './Row';
import requests from './api';

const Home: React.FC = () => {
  return (
    <main className="bg-[#141414] min-h-screen pb-10">
      <Hero />
      <div className="-mt-10 md:-mt-32 relative z-10 space-y-2 md:space-y-4">
        <Row title="Tendances Actuelles" fetchUrl={requests.fetchTrending} isLargeRow />
        <Row title="Les Mieux Notés" fetchUrl={requests.fetchTopRated} />
        <Row title="Films d'Action" fetchUrl={requests.fetchActionMovies} />
        <Row title="Comédies" fetchUrl={requests.fetchComedyMovies} />
        <Row title="Films d'Horreur" fetchUrl={requests.fetchHorrorMovies} />
        <Row title="Romance" fetchUrl={requests.fetchRomanceMovies} />
        <Row title="Documentaires" fetchUrl={requests.fetchDocumentaries} />
      </div>
    </main>
  );
};

export default Home;