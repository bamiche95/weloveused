'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Heart, Share2, Truck, Shield, RefreshCw, CheckCircle } from "lucide-react";
import { BASE_URL } from "../../config";
import { addToGuestCart } from "@/app/utils/cart";
import { useCart } from "@/app/context/CartContext";
import ReviewForm from "@/app/components/ReviewForm";
import ReviewsList from "@/app/components/reviewList";
import ProductCard from "@/app/components/ProductCard";
  import { ToastContainer, toast } from 'react-toastify';
  import { viewItem, addToCartEvent } from "@/app/lib/gtag";

interface Media {
  id: number;
  url: string;
  type: string;
}

interface Option {
  id: number;
  name: string;
  description?: string;
  hex?: string;
  postage?: number;  
}

interface Product {
  id: number;
  name: string;
  description?: string;
  price: string;
  categories: string[];
  colours: Option[];
  sizes: Option[];
  conditions?: Option;
  materials?: Option;
  media: Media[];
  stock: number;
}

interface RelatedProduct {
  id: number;
  name: string;
  price: number;
  mediaUrl?: string;
  categories?: string[];
  media?: { id: number; url: string; type: string; }[]
  url: string;
}

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedColour, setSelectedColour] = useState<Option | null>(null);
  const [selectedSize, setSelectedSize] = useState<Option | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { cart, addItem } = useCart();
  const isInCart = product ? cart.some(item => item.productId === product.id) : false;
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
const [showShippingModal, setShowShippingModal] = useState(false);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const res = await fetch(`${BASE_URL}api/products/${productId}/related`);
        const data = await res.json();
        setRelatedProducts(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (productId) fetchRelated();
  }, [productId]);

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await fetch(`${BASE_URL}api/products/${productId}`);
      const data = await res.json();
      setProduct(data);
      if (data.colours?.length > 0) setSelectedColour(data.colours[0]);
      if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);

      // ⭐ Track product view once data is loaded
      viewItem(data);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  fetchProduct();
}, [productId]);


const handleAddToCart = async () => {
  if (!product) return;
  const token = localStorage.getItem("token");

  // ⭐ Fire GA add_to_cart event BEFORE sending to backend
  addToCartEvent({
    id: product.id,
    name: product.name,
    price: product.price,
    quantity,
  });

  if (token) {
    try {
      const res = await fetch(`${BASE_URL}api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity,
          sizeId: selectedSize?.id,
        }),
      });
      if (!res.ok) throw new Error("Failed to add to cart");
      toast("Added to cart!");
    } catch (err) {
      console.error(err);
      alert("Error adding to cart");
    }
  } else {
    addToGuestCart({
      productId: product.id,
      quantity,
      name: product.name,
      price: product.price,
      size: selectedSize?.name,
      postage: selectedSize?.postage || 0,
      mediaUrl: product.media[0]?.url,
    });
    toast("Added to cart!");
  }
};


  const fetchReviews = async () => {
    try {
      const res = await fetch(`${BASE_URL}api/reviews/${productId}`);
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-600">Product not found.</p>
      </div>
    );
  }

  const currentImage = product.media[selectedImageIndex];
  const imageUrl = currentImage?.url.startsWith("http") ? currentImage.url : `${BASE_URL}${currentImage?.url}`;

  return (
    <div className="bg-white min-h-screen">
 
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <span className="hover:text-gray-900 cursor-pointer">Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-gray-900 cursor-pointer">{product.categories[0]}</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative bg-gray-50 rounded-lg overflow-hidden aspect-square"
            >
              {product.media.length > 0 ? (
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <p className="text-gray-400">No images available</p>
                </div>
              )}

              {/* Action Buttons */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`}
                />
              </button>

              <button className="absolute top-4 left-4 p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-all">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.media.map((media, idx) => {
                const thumbUrl = media.url.startsWith("http") ? media.url : `${BASE_URL}${media.url}`;
                return (
                  <button
                    key={media.id}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border transition-all ${selectedImageIndex === idx
                      ? "border-gray-900"
                      : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={thumbUrl}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col space-y-8">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                {product.categories.map((cat, i) => (
                  <span key={i} className="text-xs font-medium text-gray-600">
                    {cat}
                  </span>
                ))}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>

            
            </div>

            {/* Price */}
            <div className="border-t border-b py-6">
              <p className="text-sm text-gray-600 mb-2">Price</p>
              <p className="text-5xl font-bold text-gray-900">
                £{Number(product.price).toFixed(2)}
              </p>
             
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 gap-4">
              {product.conditions && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-600 mb-2">CONDITION</p>
                  <p className="font-medium text-gray-900">{product.conditions.name}</p>
                  {product.conditions.description && (
                    <p className="text-xs text-gray-600 mt-1">{product.conditions.description}</p>
                  )}
                </div>
              )}

              {product.materials && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-600 mb-2">MATERIAL</p>
                  <p className="font-medium text-gray-900">{product.materials.name}</p>
                  {product.materials.description && (
                    <p className="text-xs text-gray-600 mt-1">{product.materials.description}</p>
                  )}
                </div>
              )}
            </div>

            {/* Colors */}
            {product.colours.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-600 mb-3">COLOR</p>
                <div className="flex gap-3">
                  {product.colours.map((c) => (
                    <motion.button
                      key={c.id}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedColour(c)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColour?.id === c.id ? "border-gray-900" : "border-gray-300"
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-gray-600 mb-3">SIZE</p>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((s) => (
                    <motion.button
                      key={s.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedSize(s)}
                      className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                        selectedSize?.id === s.id
                          ? "border-gray-900 bg-gray-900 text-white"
                          : "border-gray-200 text-gray-900 hover:border-gray-400"
                      }`}
                    >
                      {s.name}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-xs font-semibold text-gray-600 mb-3">QUANTITY</p>
              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  −
                </button>
                <span className="px-6 py-2 font-medium text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= product.stock}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  +
                </button>
              </div>
               <p className="text-sm text-gray-600 mt-3">
                {product.stock > 0 ? `in stock: ${product.stock}` : "Out of Stock"}
              </p>
            </div>

            {/* Postage Info */}
            {selectedSize?.postage && (
              <div className="text-sm text-gray-600">
                <span className="font-medium">Postage:</span> £{Number(selectedSize.postage).toFixed(2)}
              </div>
            )}

            {/* Add to Cart */}
            {isInCart ? (
              <motion.a
                href="/cart"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-gray-900 text-white font-medium py-4 rounded-lg hover:shadow-lg transition-all text-center"
              >
                Go to Cart
              </motion.a>
            ) : (
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={async () => {
                  if (!product) return;
                  await handleAddToCart();
                  addItem({
                    productId: product.id,
                    quantity,
                    name: product.name,
                    price: product.price,
                    postage: selectedSize?.postage || 0,
                    mediaUrl: product.media[0]?.url,
                    size: selectedSize?.name
                  });
                }}
                className="w-full font-medium py-4 rounded-lg transition-all text-white"
                style={{ backgroundColor: '#ff8d6b' }}
              >
                Add to Cart
              </motion.button>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
 <button
  onClick={() => setShowShippingModal(true)}
  className="flex flex-col items-center gap-2 focus:outline-none"
>
  <Truck className="w-5 h-5 text-gray-400" />
  <p className="text-xs font-medium text-gray-600 underline">Shipping info</p>
</button>


 
              <div className="flex flex-col items-center gap-2">
                <RefreshCw className="w-5 h-5 text-gray-400" />
                <p className="text-xs font-medium text-gray-600">14 Day Returns</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Shield className="w-5 h-5 text-gray-400" />
                <p className="text-xs font-medium text-gray-600">Verified Item</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-16 pt-12 border-t">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Description</h2>
          {product.description && (
            <p className="text-gray-700 leading-relaxed text-base">
              {product.description}
            </p>
          )}
        </div>

        {/* Reviews */}
        <div className="mt-16 pt-12 border-t">
          <ReviewForm productId={product.id} onSuccess={fetchReviews} />
          <ReviewsList reviews={reviews} loading={reviewsLoading} productId={product.id} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
      <ToastContainer />

{showShippingModal && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
  >
    <motion.div
      initial={{ y: 20, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 20, opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">
        <button
          onClick={() => setShowShippingModal(false)}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold">Shipping Information</h2>
        <p className="text-sm text-white/70 mt-1">Fast & reliable delivery</p>
      </div>

      <div className="p-6 space-y-5">
        {/* Postage Fee */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl p-4 border border-blue-200/30"
        >
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Postage Fee</p>
          <p className="text-2xl font-bold text-gray-900">
            {selectedSize?.postage
              ? `£${Number(selectedSize.postage).toFixed(2)}`
              : "Calculated at checkout"}
          </p>
        </motion.div>

        {/* Delivery Time */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl p-4 border border-emerald-200/30"
        >
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Estimated Delivery</p>
          <p className="text-lg font-semibold text-gray-900">3–4 business days</p>
        </motion.div>

        {/* Couriers */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">We Deliver With</p>
          <div className="grid grid-cols-2 gap-2">
            {['InPost', 'Evri', 'Royal Mail', 'Yodel', 'Parcelforce', 'DPD', ].map((courier, i) => (
              <div
                key={courier}
                className="bg-gray-50 hover:bg-gray-100 rounded-lg p-3 text-center font-medium text-gray-700 text-sm border border-gray-200/50 transition-colors"
              >
                {courier}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <button
        onClick={() => setShowShippingModal(false)}
        className="w-full py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold hover:from-slate-800 hover:to-slate-700 transition-all border-t border-gray-100"
      >
        Close
      </button>
    </motion.div>
  </motion.div>
)}
    </div>
  );
}