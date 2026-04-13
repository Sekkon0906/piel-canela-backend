import { Schema, model } from "mongoose";

const compradorSchema = new Schema({
  id:       { type: String, required: true, unique: true },
  nombre:   { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  telefono: { type: String, default: "" },
}, { timestamps: true });

export default model("Comprador", compradorSchema);
