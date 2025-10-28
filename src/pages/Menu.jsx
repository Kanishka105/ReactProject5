import { useLoaderData, useNavigation } from "react-router-dom";
import { getMenu } from "../utils/apiRestaurant";
import MenuItem from "../components/MenuItem";

export default function Menu() {
  const menu = useLoaderData();
  const navigate = useNavigation();
  const isLoading = navigate.state === "submitting";
 
  return (
    <div className="p-4 section ">
      {isLoading && <Loader />}
      {menu.map((ob, i) => (
        <MenuItem ob={ob} key={i} />
      ))}
    </div>
  );
}
export async function MenuLoader() {
  const menu = await getMenu();
  return menu;
}
