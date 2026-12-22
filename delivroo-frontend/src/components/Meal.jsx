import { IoStar } from "react-icons/io5";
import defaultMeal from "../assets/default-meat.jpeg";
const Meal = ({
  id,
  title,
  description,
  price,
  popular,
  picture,
  addToCart,
}) => {
  return (
    <article onClick={() => addToCart({ id, title, description, price })}>
      <div>
        <h3>{title}</h3>
        {/* <p>{slicingString(description)}</p> */}
        <p>{description && description.slice(0, 60) + "..."}</p>
        <div className="price">
          <span>{price} €</span>
          {popular && (
            <>
              <span className="popular">
                <IoStar className="star" />
                Popular
              </span>
            </>
          )}
        </div>
      </div>
      {/* la il faudrait dans ce cas gérer la taille des article (la hauteur)
                            {picture && (
                              <img
                                src={picture}
                                alt="bon plat apetissant"
                              />
                            )} */}
      <img src={picture ? picture : defaultMeal} alt="bon plat apetissant" />
    </article>
  );
};

export default Meal;
