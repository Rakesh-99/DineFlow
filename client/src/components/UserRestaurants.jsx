import RestaurantListings from "./RestaurantListings";
import FoodAndLocation from "./FoodAndLocation";

const UserRestaurant = () => {
  return (
    <>
      <div className="mt-20">
        <div className="flex lg:flex-row flex-col  mb-10  w-full  justify-between">
          <h1 className="text-base md:mx-2 mx-5 md:text-2xl font-bold">
            Restaurants in your City
          </h1>
          <FoodAndLocation />
        </div>

        <RestaurantListings />
      </div>
    </>
  );
};

export default UserRestaurant;
