import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { viewMainCategories } from "@/api/categoryApi";

import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

const Footer = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await viewMainCategories();
        setCategories(res.categories || []);
      } catch (error) {
        console.error("Footer category error:", error);
      }
    };

    fetchCategories();
  }, []);

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", name: "Facebook" },
    { icon: Twitter, href: "https://twitter.com", name: "Twitter" },
    { icon: Instagram, href: "https://instagram.com", name: "Instagram" },
    { icon: Youtube, href: "https://youtube.com", name: "YouTube" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold">S</span>
              </div>
              <span className="text-2xl font-bold">Sarivo</span>
            </Link>

            <p className="text-gray-400 mb-4">
              Your destination for quality products and style.
            </p>

            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Karachi, Pakistan
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +92 123 4567890
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                support@sarivo.com
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Categories</h4>

            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat._id}>
                  <Link
                    to={`/category/${cat.slug}/${cat._id}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700"
                  whileHover={{ scale: 1.1 }}
                >
                  <social.icon className="h-5 w-5 text-gray-400 hover:text-white" />
                </motion.a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-400 text-sm">
          © 2025 Sarivo. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;