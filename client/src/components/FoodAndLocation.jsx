import { MapPin, Search } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

const FoodAndLocation = () => {
  const [isShowSearchBar, setIsShowSearchBar] = useState(false);
  const [searchFoodData, setSearchFoodData] = useState("");
  const { theme } = useSelector((state) => state.themeSlice);
  const isDark = theme === "dark";
  const { userAddress, userData } = useSelector(
    (state) => state.currentuserSlice,
  );
  const { userCityBasedRestaurants } = useSelector(
    (state) => state.currentOwnerRestaurants,
  );
  const { sampleRestaurants } = useSelector(
    (state) => state.currentOwnerRestaurants,
  );

  const inputFoodDataHandler = (e) => {
    const { value } = e.target;
    setSearchFoodData(value);
  };

  const formatAddress = (address) => {
    const { street, city, state } = address;

    const data = street + "," + city + "," + state;
    return data;
  };

  return (
    <>
      <div className="px-5">
        {userData?.role === "user" && (
          <>
            <div className="flex gap-2 lg:gap-5 lg:flex-row flex-col">
              {/* City location :  */}
              <div className={`flex items-center gap-2 `}>
                <MapPin color="#F54927" className="lg:size-7 size-4!" />
                <input
                  type="text"
                  disabled
                  value={formatAddress(userAddress)}
                  className={` text-sm w-60 ${isDark ? "text-zinc-400" : "text-zinc-500"} `}
                />
              </div>

              {/* Search food and restaurants :  */}
              <div className="">
                {userCityBasedRestaurants ||
                sampleRestaurants?.sampleResData ? (
                  <div
                    className={` border py-2 px-5 md:px-0 rounded-md flex relative  items-center ${theme === "dark" ? "border-zinc-600" : "border-zinc-200"}`}
                  >
                    <Search
                      color="gray"
                      className=" size-4.5! absolute  md:left-5 lg:cursor-default cursor-pointer"
                      onClick={() => setIsShowSearchBar(!isShowSearchBar)}
                    />
                    <input
                      type="text"
                      value={searchFoodData}
                      onChange={inputFoodDataHandler}
                      placeholder="Search food, restaurants .."
                      className="  text-sm  w-full outline-none ml-7 md:ml-12 rounded-md  lg:w-60 "
                    />
                  </div>
                ) : (
                  <></>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default FoodAndLocation;
