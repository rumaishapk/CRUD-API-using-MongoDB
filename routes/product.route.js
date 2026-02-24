import express from "express";
//import Product from "./models/product.model.js";
import {getProducts, getProduct, createProducts ,updateProduct ,deleteProduct} from "../controllers/product.controller.js"
// import Product from "../controllers/product.controller.js"

const router = express.Router();

router.get("/" , getProducts);

router.get("/:id" , getProduct )

router.post("/", createProducts)

router.put("/:id",updateProduct)

router.delete("/:id",deleteProduct)






export default router;
