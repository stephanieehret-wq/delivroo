const Hero = ({ isLoading, data }) => {
  return (
    <section className="hero">
      <div className="container">
        {isLoading ? (
          <p>Chargement...</p>
        ) : (
          <>
            <div>
              <h1>{data.restaurant.name}</h1>
              <p>{data.restaurant.description}</p>
            </div>
            <img
              src={data.restaurant.picture}
              alt="magnifique plateau de petit déjeuner"
            />
          </>
        )}
      </div>
    </section>
  );
};

export default Hero;
