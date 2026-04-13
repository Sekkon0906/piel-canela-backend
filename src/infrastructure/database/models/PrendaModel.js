import { Schema, model } from "mongoose";

const prendaSchema = new Schema({
  id:        { type: String, required: true, unique: true },
  nombre:    { type: String, required: true },
  precio:    { type: Number, required: true },
  categoria: { type: String, required: true },
  cantidad:  { type: Number, required: true },
}, { timestamps: true });

export default model("Prenda", prendaSchema);
