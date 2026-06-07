import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
const messages = [
  "Who are your target users?",
  "What is your expected timeline?",
  "Do you need authentication?",
  "Will this be web, mobile, or both?",
];
export default function DiscoveryPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const generateArchitecture = () => {
    setLoading(true);
    setTimeout(() => {
      navigate("/architecture");
    }, 2000);
  };
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {" "}
      <Navbar />{" "}
      <div className="max-w-5xl mx-auto px-6 py-12">
        {" "}
        <div className="grid lg:grid-cols-3 gap-8">
          {" "}
          {/* SIDEBAR */}{" "}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-fit">
            {" "}
            <h3 className="text-xl font-bold"> Project Summary </h3>{" "}
            <p className="text-gray-400 mt-4"> AI Travel Planning Platform </p>{" "}
            <div className="mt-8">
              {" "}
              <div className="flex justify-between text-sm text-gray-400">
                {" "}
                <span>Progress</span> <span>25%</span>{" "}
              </div>{" "}
              <div className="w-full bg-white/10 h-2 rounded-full mt-2">
                {" "}
                <div className="bg-blue-500 h-2 w-1/4 rounded-full"></div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* CHAT */}{" "}
          <div className="lg:col-span-2">
            {" "}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              {" "}
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="mb-6"
                >
                  {" "}
                  <div className="inline-block bg-blue-600 rounded-2xl px-5 py-4">
                    {" "}
                    <div className="font-semibold mb-2"> ForgeAI </div>{" "}
                    <div>{message}</div>{" "}
                  </div>{" "}
                </motion.div>
              ))}{" "}
              <div className="mt-10 flex gap-3">
                {" "}
                <input
                  type="text"
                  placeholder="Type your answer..."
                  className=" flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none "
                />{" "}
                <button className=" bg-blue-600 px-6 rounded-xl hover:bg-blue-700 ">
                  {" "}
                  Send{" "}
                </button>{" "}
              </div>{" "}
              {loading && (
                <div className="mt-8 flex items-center gap-3">
                  {" "}
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></div>{" "}
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:200ms]"></div>{" "}
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:400ms]"></div>{" "}
                  <span className="text-gray-400">
                    {" "}
                    ForgeAI is generating architecture...{" "}
                  </span>{" "}
                </div>
              )}{" "}
              <button
                onClick={generateArchitecture}
                disabled={loading}
                className=" mt-8 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl transition disabled:opacity-50 "
              >
                {" "}
                {loading ? "Generating..." : "Generate Architecture"}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
