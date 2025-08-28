import mongoose from 'mongoose';


const ProductSchema = new mongoose.Schema(
{
name: { type: String, required: true },
shortDescription: { type: String, required: true },
description: { type: String, required: true },
price: { type: Number, required: true },
sizes: [{ type: String }],
images: [{ type: String }],
category: { type: String, default: 'General' },
rating: { type: Number, default: 0 },
numReviews: { type: Number, default: 0 }
},
{ timestamps: true }
);


export default mongoose.model('Product', ProductSchema);