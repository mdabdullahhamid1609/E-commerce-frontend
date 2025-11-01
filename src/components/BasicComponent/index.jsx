import { useContext } from "react";

import { ShopContext } from "../Context/ShopContext";

export default function BasicComponent()
{
    const { products } = useContext(ShopContext);
    console.log(products);
    return (
    <>
    <div>
      <p>Total products: {products.length}</p>
    </div>
    </>
) 
}