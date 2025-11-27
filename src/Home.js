import Header from "./Header";
import FoodOption from "./utils/Foodoptions";
import GroceryOption from "./GroceryOptions";
import DineOption from "./DineOption";

export default function Home(){


    return (
        <>
         <Header></Header>
         <FoodOption></FoodOption>
         <GroceryOption></GroceryOption>
         <DineOption></DineOption>
        </>
    )
}